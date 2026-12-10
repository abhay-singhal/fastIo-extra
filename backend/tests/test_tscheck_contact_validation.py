"""
Criterion: Estimate is attached to the contact enquiry.
POST /api/contact validates required fields (400 on missing / invalid email).
A fully valid submission with an attached `estimate` object is covered by the
browser check `contact-estimate-attach-and-submit` (which also exercises the
UI), so this file only exercises the pure-API validation paths to avoid
sending duplicate real emails via nodemailer.
"""
import httpx


def test_contact_missing_fields_returns_400(base_url):
    # Missing email and message
    resp = httpx.post(
        f"{base_url}/api/contact",
        json={"name": "TSCheck Missing Fields"},
        timeout=30,
    )
    assert resp.status_code == 400, resp.text
    body = resp.json()
    assert body.get("ok") is False
    assert "error" in body


def test_contact_invalid_email_returns_400(base_url):
    resp = httpx.post(
        f"{base_url}/api/contact",
        json={
            "name": "TSCheck Invalid Email",
            "email": "not-an-email",
            "message": "tscheck-contact-invalid-email test message",
        },
        timeout=30,
    )
    assert resp.status_code == 400, resp.text
    body = resp.json()
    assert body.get("ok") is False
    assert "error" in body
