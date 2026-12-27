## Summary
Briefly describe what this PR changes and why.

Closes #(issue number, if applicable)

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Provider adapter
- [ ] Security / hardening
- [ ] Documentation / chore

## Testing
Describe how you verified these changes:
- [ ] `python -m pytest tests/test_config.py tests/test_security_boundaries.py` (in `services/control-plane`)
- [ ] `python -m pytest tests/test_license_server.py` (in `services/license-server`)
- [ ] `npm run build` (in `web`)

## Checklist
- [ ] No secrets, `.env` files, or local `.db` artifacts are committed
- [ ] Added or updated unit tests for new behavior
- [ ] Updated documentation where relevant
