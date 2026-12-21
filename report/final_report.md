# TechNova Secure Solutions - Lab Project Report

- **Student Name:** Abdul Hadi Arain
- **Program:** BSAIET (BE AI), Fall 2026
- **Institution:** International Islamic University Islamabad (IIUI)
- **Repository:** technova--025850-BEAI-F26-

## Module 1: Hardware & OS Setup
Completed initial environment setup, repository structure, and hardware/OS documentation.

## Module 2: Network Design (VLSM)
Designed a VLSM addressing scheme from 192.168.20.0/24 for Staff (/26), Developers (/27), and Guests (/28) using a Star Topology (network/ip_plan.md). Cisco Packet Tracer topology (network/office.pkt) and ping evidence pending installation.

## Module 3: Company Website
Built and deployed a responsive company website for TechNova Secure Solutions (web/index.html, web/style.css, web/script.js) featuring dark mode, service cards, and client-side contact form validation.
- Evidence: screenshots/m3_web_full.png, screenshots/m3_web_validation_error.png, screenshots/m3_web_mobile_400px.png

## Module 4: Linux Server & Containers
Configured plan for Ubuntu server directories (/srv/technova/{staff,dev,guest}), user groups, permissions, reporting script, and Nginx Docker hosting. Execution pending Docker Desktop installation.

## Module 5: Python Log Analysis
Prepared Jupyter Notebook script (python/log_analysis.ipynb) to parse auth_log.csv, identify suspicious IPs with >5 failed login attempts, generate a bar chart, and export firewall block commands (block_ips.bat).

## Module 6: Windows Security & Hardening
Verified Windows Firewall status, added an inbound block rule for TCP Port 23 (Telnet), confirmed Windows Defender real-time protection, and documented the security checklist (security/security_checklist.md).
- Evidence: screenshots/m6_security_hardening.png
