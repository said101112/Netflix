# 🚀 Deployment Guide — Netflix Clone across 4 VMs

## VM IP Addresses (to configure in .env.prod)

| VM  | Role                    | IP Address       | Owner     |
|-----|-------------------------|------------------|-----------|
| VM1 | Frontend (Nginx)        | 192.168.11.222   | Friend PC |
| VM2 | Backend (Node.js API)   | 192.168.11.220   | Your PC   |
| VM3 | Database (MongoDB)      | 192.168.11.221   | Your PC   |
| VM4 | Storage & Monitoring    | 192.168.11.223   | Friend PC |

> ⚠️ Update the IPs in `.env.prod` before deploying!
