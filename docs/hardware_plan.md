# Module 1: Hardware and OS Plan

## 1. Lab PC Specifications
- **Motherboard:** MECHREVO R14P Series-7430U
- **CPU / RAM / Storage:** (Task Manager se dekh kar yahan likh do)

## 2. Staff Workstation (Budget: up to PKR 120,000)
| Component | Your Choice | Reason | Approximate Price (PKR) |
|---|---|---|---|
| CPU | Intel Core i5-12400 (12th Gen) | Good multitasking for office apps | 42,000 |
| Motherboard | H610M LGA 1700 (ASUS/Gigabyte) | Reliable and budget-friendly | 24,000 |
| RAM | 16GB DDR4 3200MHz | Smooth browser and Office workflow | 11,500 |
| Storage | 512GB NVMe SSD | Fast boot and app loading | 12,500 |
| Power Supply | 450W 80+ Bronze PSU | Stable power for non-GPU build | 10,000 |
| Casing | Standard ATX Case | Good airflow, fits budget | 8,000 |
| **Total** | | | **108,000** |

## 3. Small Office Server (Budget: up to PKR 300,000)
| Component | Your Choice | Reason | Approximate Price (PKR) |
|---|---|---|---|
| CPU | Intel Core i7-13700 | High core count for VMs and containers | 95,000 |
| Motherboard | B760 ATX Board | Supports high RAM and multiple drives | 55,000 |
| RAM | 64GB DDR4/DDR5 | Needed for hosting web, DB, and users | 50,000 |
| Storage | 2x 1TB NVMe SSD (RAID 1) | Speed plus data redundancy | 42,000 |
| Power Supply | 650W 80+ Gold PSU | Continuous 24/7 reliability | 25,000 |
| Casing & Cooling | Full Tower + Air Cooler | Better thermal management | 22,000 |
| **Total** | | | **289,000** |

## 4. Developer OS Plan & Justification
**Choice:** Windows 11 with a Linux Virtual Machine (VirtualBox/WSL2).

**Justification:** Developers get native support for Windows tools (VS Code, MS Office, Packet Tracer) while testing server and Docker deployments inside an isolated Linux environment. It avoids dual-boot risks such as accidental partitioning mistakes or bootloader corruption. The main risk of this choice is higher RAM usage when running both operating systems simultaneously.
