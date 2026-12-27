"""
License verification service for Pro features.

This module handles:
- License key validation
- License activation/deactivation
- Pro feature status checking
"""

import os
import re
from datetime import datetime
from typing import Optional, Dict
import requests
from sqlmodel import Session, select
from app.core.models import SystemSetting
from app.core.encryption import decrypt_value, encrypt_value


class LicenseChecker:
    """Service for managing and validating Pro License keys."""
    
    LICENSE_KEY_PATTERN = r'^COMPUTEHUB-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$'
    GUMROAD_LICENSE_KEY_PATTERN = r'^[A-F0-9]{8}-[A-F0-9]{8}-[A-F0-9]{8}-[A-F0-9]{8}$'
    GUMROAD_VERIFY_URL = "https://api.gumroad.com/v2/licenses/verify"
    DEFAULT_GUMROAD_PRODUCT_ID = "RRhh2zqH1FQlAGjFjU71Mg=="
    LICENSE_KEY_SETTING = "pro_license_key"
    LICENSE_ACTIVATED_AT_SETTING = "pro_license_activated_at"
    
    def __init__(self, db: Session):
        self.db = db

    def _is_computehub_format(self, license_key: str) -> bool:
        return bool(re.match(self.LICENSE_KEY_PATTERN, license_key))

    def _is_gumroad_format(self, license_key: str) -> bool:
        return bool(re.match(self.GUMROAD_LICENSE_KEY_PATTERN, license_key))
    
    def validate_format(self, license_key: str) -> bool:
        """
        Validate License Key format.
        
        Supported formats:
        - ComputeHub: COMPUTEHUB-XXXX-XXXX-XXXX-XXXX (A-Z, 0-9)
        - Gumroad:    XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX (A-F, 0-9)
        
        Args:
            license_key: The license key to validate
            
        Returns:
            True if format is valid, False otherwise
        """
        if not license_key:
            return False
        
        normalized = license_key.strip().upper()
        return self._is_computehub_format(normalized) or self._is_gumroad_format(normalized)
    
    def _verify_gumroad_license(self, license_key: str) -> None:
        """Verify a Gumroad license key via the Gumroad License Verify API."""
        gumroad_product_id = os.getenv("GUMROAD_PRODUCT_ID") or self.DEFAULT_GUMROAD_PRODUCT_ID

        try:
            response = requests.post(
                self.GUMROAD_VERIFY_URL,
                data={
                    "product_id": gumroad_product_id,
                    "license_key": license_key,
                    "increment_uses_count": "true",
                },
                timeout=10,
            )
            if getattr(response, "status_code", 200) == 404:
                try:
                    result = response.json()
                except Exception:
                    result = {"success": False, "message": "Invalid license key"}
            else:
                response.raise_for_status()
                result = response.json()
        except Exception as exc:
            raise ValueError("License verification service is unavailable") from exc

        if result.get("success") is not True:
            raise ValueError(result.get("message", "License verification failed"))

        purchase = result.get("purchase") or {}
        if purchase.get("refunded"):
            raise ValueError("License has been refunded and cannot be activated")
        if purchase.get("chargebacked"):
            raise ValueError("License has been chargebacked and cannot be activated")
        if purchase.get("disputed"):
            raise ValueError("License is disputed and cannot be activated")

    def _verify_computehub_license(self, license_key: str) -> None:
        """Verify a COMPUTEHUB-* license key via the configured license server."""
        license_server_url = os.getenv("LICENSE_SERVER_URL")
        if not license_server_url:
            raise ValueError("License verification service is not configured")

        try:
            response = requests.post(
                f"{license_server_url.rstrip('/')}/api/verify",
                json={"license_key": license_key},
                timeout=10,
            )
            response.raise_for_status()
            result = response.json()
        except Exception as exc:
            raise ValueError("License verification service is unavailable") from exc

        if not result.get("valid"):
            raise ValueError(result.get("message", "License verification failed"))

    def activate_license(self, license_key: str) -> Dict:
        """
        Activate a Pro License.
        
        Steps:
        1. Normalize and validate format
        2. Verify with Gumroad API or remote license server
        3. Save encrypted key to local database
        
        Args:
            license_key: License key to activate
            
        Returns:
            Dict with activation details
            
        Raises:
            ValueError: If license key is invalid
        """
        # Step 1: Normalize and validate format
        if not license_key:
            raise ValueError(
                "Invalid license key format. Expected Gumroad key "
                "(XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX) or "
                "COMPUTEHUB-XXXX-XXXX-XXXX-XXXX"
            )

        license_key = license_key.strip().upper()
        if not self.validate_format(license_key):
            raise ValueError(
                "Invalid license key format. Expected Gumroad key "
                "(XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX) or "
                "COMPUTEHUB-XXXX-XXXX-XXXX-XXXX"
            )
        
        # Step 2: Remote verification
        if self._is_gumroad_format(license_key):
            self._verify_gumroad_license(license_key)
        else:
            self._verify_computehub_license(license_key)
        
        # Step 3: Save to local database
        encrypted_key = self._encrypt_license_key(license_key)
        masked_key = self._mask_license_key(license_key)
        activated_at = datetime.utcnow().isoformat()
        
        # Store license key
        key_setting = self.db.exec(
            select(SystemSetting).where(SystemSetting.key == self.LICENSE_KEY_SETTING)
        ).first()
        
        if key_setting:
            key_setting.value = encrypted_key
            key_setting.updated_at = datetime.utcnow()
        else:
            key_setting = SystemSetting(
                key=self.LICENSE_KEY_SETTING,
                value=encrypted_key,
                description="Pro License Key (encrypted)",
                is_secret=True
            )
        
        self.db.add(key_setting)
        
        # Store activation timestamp
        time_setting = self.db.exec(
            select(SystemSetting).where(SystemSetting.key == self.LICENSE_ACTIVATED_AT_SETTING)
        ).first()
        
        if time_setting:
            time_setting.value = activated_at
            time_setting.updated_at = datetime.utcnow()
        else:
            time_setting = SystemSetting(
                key=self.LICENSE_ACTIVATED_AT_SETTING,
                value=activated_at,
                description="Pro License Activation Time"
            )
        
        self.db.add(time_setting)
        self.db.commit()
        
        return {
            "success": True,
            "message": "Pro License activated successfully",
            "license_key": masked_key,
            "activated_at": activated_at,
            "is_pro_enabled": True
        }
    
    def get_license_status(self) -> Dict:
        """
        Get current License status.
        
        Returns:
            Dict with license status information
        """
        license_setting = self.db.exec(
            select(SystemSetting).where(SystemSetting.key == self.LICENSE_KEY_SETTING)
        ).first()
        
        if not license_setting:
            return {
                "is_pro_enabled": False,
                "message": "No Pro License activated"
            }
        
        try:
            decrypted_key = self._decrypt_license_key(license_setting.value)
        except Exception:
            return {
                "is_pro_enabled": False,
                "message": "Stored Pro License could not be decrypted"
            }

        if not self.validate_format(decrypted_key):
            return {
                "is_pro_enabled": False,
                "message": "Stored Pro License is invalid"
            }

        activated_at_setting = self.db.exec(
            select(SystemSetting).where(
                SystemSetting.key == self.LICENSE_ACTIVATED_AT_SETTING
            )
        ).first()
        
        return {
            "is_pro_enabled": True,
            "license_key": self._mask_license_key(decrypted_key),
            "activated_at": activated_at_setting.value if activated_at_setting else None,
            "message": "Pro License is active"
        }
    
    def is_pro_enabled(self) -> bool:
        """
        Quick check if Pro features are enabled.
        
        This is optimized for use in decorators and middleware.
        
        Returns:
            True if Pro License is active, False otherwise
        """
        license_setting = self.db.exec(
            select(SystemSetting).where(SystemSetting.key == self.LICENSE_KEY_SETTING)
        ).first()
        
        if not license_setting or not license_setting.value:
            return False
        try:
            return self.validate_format(self._decrypt_license_key(license_setting.value))
        except Exception:
            return False
    
    def deactivate_license(self) -> bool:
        """
        Deactivate the current Pro License.
        
        Returns:
            True if deactivation was successful, False if no license was active
        """
        license_setting = self.db.exec(
            select(SystemSetting).where(SystemSetting.key == self.LICENSE_KEY_SETTING)
        ).first()
        
        if not license_setting:
            return False
        
        # Delete license key
        self.db.delete(license_setting)
        
        # Delete activation timestamp
        activated_at_setting = self.db.exec(
            select(SystemSetting).where(
                SystemSetting.key == self.LICENSE_ACTIVATED_AT_SETTING
            )
        ).first()
        
        if activated_at_setting:
            self.db.delete(activated_at_setting)
        
        self.db.commit()
        
        return True
    
    def _mask_license_key(self, license_key: str) -> str:
        """
        Mask license key for display.
        
        Examples:
        - COMPUTEHUB-A1B2-C3D4-E5F6-G7H8 -> COMPUTEHUB-****-****-****-G7H8
        - AAAAAAAA-BBBBBBBB-CCCCCCCC-DDDDDDDD -> ********-****-****-DDDDDDDD
        
        Args:
            license_key: The full license key
            
        Returns:
            Masked license key
        """
        parts = license_key.strip().upper().split('-')
        if len(parts) == 5:
            return f"{parts[0]}-****-****-****-{parts[4]}"
        if len(parts) == 4:
            return f"********-****-****-{parts[3]}"
        return "****-****-****-****"
    
    def _encrypt_license_key(self, license_key: str) -> str:
        """
        Encrypt license key for secure storage.
        
        Uses Fernet encryption (same as API keys).
        
        Args:
            license_key: The license key to encrypt
            
        Returns:
            Encrypted license key (base64 encoded)
        """
        return encrypt_value(license_key)
    
    def _decrypt_license_key(self, encrypted_key: str) -> str:
        """
        Decrypt license key from storage.
        
        Args:
            encrypted_key: The encrypted license key
            
        Returns:
            Decrypted license key
        """
        return decrypt_value(encrypted_key)
