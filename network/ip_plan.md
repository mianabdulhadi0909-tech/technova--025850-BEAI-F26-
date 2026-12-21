# Module 2: Network Design (VLSM Plan)

Base Block: 192.168.20.0/24

| Group | Devices | Network Address | Subnet Mask (Prefix) | First Host (Gateway) | Last Host | Broadcast Address |
|---|---|---|---|---|---|---|
| Staff | 50 | 192.168.20.0 | 255.255.255.192 (/26) | 192.168.20.1 | 192.168.20.62 | 192.168.20.63 |
| Developers | 25 | 192.168.20.64 | 255.255.255.224 (/27) | 192.168.20.65 | 192.168.20.94 | 192.168.20.95 |
| Guests | 10 | 192.168.20.96 | 255.255.255.240 (/28) | 192.168.20.97 | 192.168.20.110 | 192.168.20.111 |

## Topology & Cabling
- Topology: Star Topology
- Advantage: Easy troubleshooting; if one cable fails, other devices keep working.
- Disadvantage: Single point of failure; if the central switch fails, the whole network goes down.
- Cabling: Copper Straight-Through cables (PC/Server to Switch).
