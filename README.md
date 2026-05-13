# 📦 Product Manager — Next.js + MongoDB

ระบบจัดการสินค้าด้วย Next.js และ MongoDB พร้อม 10 themes ให้เลือก

---

## สิ่งที่ต้องติดตั้งก่อน

| โปรแกรม | ทำไมต้องใช้ |
|---------|------------|
| Docker Desktop | รัน MongoDB บนเครื่องเราเอง |
| Node.js | รันโปรเจ็ค Next.js |
| Git | ดาวน์โหลดโค้ดจาก GitHub |

---

## ขั้นตอนที่ 1 — ติดตั้ง Docker Desktop

Docker คือโปรแกรมที่ช่วยให้เราสามารถรัน MongoDB ได้โดยไม่ต้องติดตั้งลงเครื่องโดยตรง

### Windows

1. เปิดเว็บ [https://www.docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop)
2. กด **"Download for Windows"**
3. ดับเบิลคลิกไฟล์ที่ดาวน์โหลดมา (`Docker Desktop Installer.exe`)
4. กด **OK / Next** ไปเรื่อย ๆ จนเสร็จ
5. **Restart เครื่อง** (สำคัญมาก)
6. เปิด Docker Desktop ขึ้นมา รอจนไอคอนวาฬ 🐳 ที่ Taskbar ค้างนิ่ง (แปลว่า Docker พร้อมใช้งาน)

> ⚠️ ถ้าขึ้นว่า **"WSL 2 installation is incomplete"**
> ให้เปิด PowerShell แล้วรัน:
> ```
> wsl --install
> ```
> แล้ว Restart เครื่องอีกครั้ง

### Mac

1. เปิดเว็บ [https://www.docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop)
2. เลือกให้ตรงกับ Mac ของตัวเอง:
   - Mac ที่ซื้อหลังปี 2020 → **"Download for Mac — Apple Silicon"**
   - Mac รุ่นเก่า → **"Download for Mac — Intel Chip"**
   - (ไม่แน่ใจ → คลิก Apple logo 🍎 มุมบนซ้าย → About This Mac → ดูที่ Chip/Processor)
3. เปิดไฟล์ `.dmg` ที่ดาวน์โหลดมา ลาก Docker ไปไว้ที่โฟลเดอร์ Applications
4. เปิด Docker Desktop จาก Applications
5. รอจนไอคอนวาฬ 🐳 ที่ Menu Bar ค้างนิ่ง

---

## ขั้นตอนที่ 2 — ติดตั้ง Node.js

### Windows และ Mac (วิธีเดียวกัน)

1. เปิดเว็บ [https://nodejs.org](https://nodejs.org)
2. กดดาวน์โหลดฝั่ง **LTS** (ตัวซ้าย — แนะนำสำหรับผู้ใช้ทั่วไป)
3. ติดตั้งตามปกติ กด Next ไปเรื่อย ๆ
4. ตรวจสอบว่าติดตั้งสำเร็จ — เปิด Terminal แล้วพิมพ์:
   ```
   node -v
   ```
   ถ้าขึ้นเลขเวอร์ชัน เช่น `v20.11.0` แปลว่าสำเร็จ ✅

> **เปิด Terminal ยังไง?**
> - Windows: กดปุ่ม `Windows` แล้วพิมพ์ `cmd` หรือ `powershell` แล้วกด Enter
> - Mac: กด `Command + Space` พิมพ์ `Terminal` แล้วกด Enter

---

## ขั้นตอนที่ 3 — ติดตั้ง Git

### Windows

1. เปิดเว็บ [https://git-scm.com/download/win](https://git-scm.com/download/win)
2. ดาวน์โหลดและติดตั้ง กด Next ไปเรื่อย ๆ (ไม่ต้องเปลี่ยน option อะไร)

### Mac

Git มักติดตั้งมาแล้ว ลองพิมพ์ใน Terminal:
```
git -v
```
ถ้าขึ้นเลขเวอร์ชันแปลว่ามีแล้ว ถ้าไม่มีให้ติดตั้ง Xcode Command Line Tools:
```
xcode-select --install
```

---

## ขั้นตอนที่ 4 — ดาวน์โหลดโปรเจ็ค

เปิด Terminal แล้วรันทีละบรรทัด:

```bash
git clone https://github.com/tatchaitatchai/classroom-next-mongo.git
```

```bash
cd classroom-next-mongo
```

```bash
npm install
```

> `npm install` อาจใช้เวลา 1–3 นาที รอจนเสร็จ

---

## ขั้นตอนที่ 5 — สร้างไฟล์ตั้งค่า (.env.local)

ไฟล์นี้เก็บ password สำหรับเชื่อมต่อ MongoDB จึงไม่ได้อยู่บน GitHub ต้องสร้างเอง

### Windows

1. เปิด Notepad
2. วางข้อความนี้ลงไป:
   ```
   MONGODB_URI=mongodb://root:password@localhost:27017/mydb?authSource=admin
   ```
3. **File → Save As** เลือกโฟลเดอร์โปรเจ็ค `classroom-next-mongo`
4. ตั้งชื่อไฟล์เป็น `.env.local` (มีจุดนำหน้า ห้ามลืม)
5. เปลี่ยน **"Save as type"** เป็น **All Files** (ไม่งั้นจะกลายเป็น `.env.local.txt`)
6. กด Save

### Mac

รันใน Terminal (ให้แน่ใจว่าอยู่ในโฟลเดอร์โปรเจ็คแล้ว):

```bash
echo 'MONGODB_URI=mongodb://root:password@localhost:27017/mydb?authSource=admin' > .env.local
```

---

## ขั้นตอนที่ 6 — รัน MongoDB ด้วย Docker

**เปิด Docker Desktop ให้พร้อมก่อน** (ไอคอนวาฬต้องค้างนิ่ง)

### Mac / Linux

รันคำสั่งนี้ใน Terminal:

```bash
docker run -d \
  --name mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=root \
  -e MONGO_INITDB_ROOT_PASSWORD=password \
  mongo:7
```

### Windows (PowerShell หรือ cmd)

รันเป็นบรรทัดเดียว:

```
docker run -d --name mongodb -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=root -e MONGO_INITDB_ROOT_PASSWORD=password mongo:7
```

ตรวจสอบว่า MongoDB รันอยู่:
```bash
docker ps
```
ถ้าเห็น `mongodb` ในตาราง แปลว่าสำเร็จ ✅

> ⚠️ ถ้าขึ้น error **"name already in use"** แปลว่าสร้างไปแล้ว ไม่ต้องรันอีก ข้ามไปขั้นตอนต่อไปได้เลย

---

## ขั้นตอนที่ 7 — รันโปรเจ็ค

```bash
npm run dev
```

รอจนขึ้นข้อความประมาณนี้:
```
▲ Next.js 16.x.x
- Local: http://localhost:3000
```

จากนั้นเปิดเบราว์เซอร์ไปที่:

**http://localhost:3000/products**

---

## การใช้งานครั้งต่อไป (หลังจาก Restart เครื่อง)

ทุกครั้งที่เปิดเครื่องมาใหม่ ทำแค่ 3 อย่าง:

**1.** เปิด **Docker Desktop** รอให้ไอคอนวาฬค้างนิ่ง

**2.** เปิด Terminal แล้ว `cd` เข้าโฟลเดอร์โปรเจ็ค:
```bash
cd classroom-next-mongo
```

**3.** รัน:
```bash
docker start mongodb
npm run dev
```

---

## เปลี่ยน Theme

แก้ไขไฟล์ `lib/theme-config.ts` บรรทัดสุดท้าย เปลี่ยนชื่อ theme แล้วบันทึก เบราว์เซอร์จะ refresh อัตโนมัติ:

```ts
export const CURRENT_THEME: ThemeKey = "aurora"; // ← เปลี่ยนตรงนี้
```

| ชื่อ theme | Layout | สี |
|-----------|--------|-----|
| `aurora` | Sidebar | Purple + Pink |
| `ocean` | Magazine | Dark Blue |
| `forest` | Masonry | Green + Amber |
| `sunset` | Dashboard | Orange + Rose |
| `midnight` | Kanban | Dark + Neon |
| `boutique` | Luxury | Rose + Gold |
| `nordic` | Nordic Grid | White + Black |
| `cyber` | Terminal | Black + Green |
| `sakura` | Minimal | Soft Pink |
| `royal` | Hero | Indigo + Gold |

---

## แก้ปัญหาเบื้องต้น

**`npm install` ติดตั้งไม่ได้ / error**
→ ปิด Terminal แล้วเปิดใหม่ รันอีกครั้ง

**หน้าเว็บขึ้น error "Cannot connect to MongoDB"**
→ ตรวจสอบว่า Docker Desktop เปิดอยู่
→ รัน `docker start mongodb` แล้วลองใหม่

**`docker run` ขึ้น error "name already in use"**
→ MongoDB ถูกสร้างไปแล้ว รันแค่ `docker start mongodb` พอ

**port 3000 ถูกใช้งานอยู่ / error EADDRINUSE**
→ รัน `npm run dev -- -p 3001` แล้วเปิด `http://localhost:3001/products` แทน
