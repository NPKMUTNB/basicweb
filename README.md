# แบบฟอร์มการลงทะเบียน (Registration Form)

## คำอธิบาย (Description)
แอปพลิเคชันแบบฟอร์มการลงทะเบียนที่สร้างด้วย Node.js, Express และ SQLite ซึ่งรองรับการบันทึกข้อมูลชื่อ อีเมล และประเทศของผู้ใช้

A registration form application built with Node.js, Express, and SQLite that supports saving user data including name, email, and country.

## คุณสมบัติ (Features)
- ✅ แบบฟอร์มการลงทะเบียนที่ใช้งานง่าย
- ✅ การตรวจสอบข้อมูลแบบเรียลไทม์
- ✅ การบันทึกข้อมูลลงในฐานข้อมูล SQLite
- ✅ การแสดงรายการผู้ลงทะเบียนทั้งหมด
- ✅ การจัดการข้อผิดพลาด (เช่น อีเมลซ้ำ)
- ✅ ดีไซน์ที่ตอบสนอง (Responsive Design)
- ✅ รองรับภาษาไทยและอังกฤษ

## การติดตั้งและใช้งาน (Installation & Usage)

### 1. เริ่มต้นใช้งาน
```bash
# เริ่มต้นเซิร์ฟเวอร์
npm start

# หรือสำหรับการพัฒนา
npm run dev
```

### 2. เข้าสู่แอปพลิเคชัน
เปิดเว็บเบราว์เซอร์และไปที่: `http://localhost:3000`

### 3. การใช้งานแบบฟอร์ม
1. กรอกชื่อของคุณ
2. กรอกอีเมลที่ถูกต้อง
3. เลือกประเทศจากรายการ dropdown
4. คลิกปุ่ม "ลงทะเบียน"

### 4. การดูข้อมูลที่ลงทะเบียน
คลิกปุ่ม "ดูข้อมูลทั้งหมด" เพื่อดูรายการผู้ลงทะเบียนทั้งหมด

## API Endpoints

### การเข้าถึง API Specification
- **HTML Documentation**: `http://localhost:3000/api-docs` - เอกสาร API แบบ interactive พร้อม testing interface
- **JSON Specification**: `http://localhost:3000/api/spec` - OpenAPI 3.0 JSON specification สำหรับเครื่องมือภายนอก
- **Main Application**: `http://localhost:3000/` - หน้าแบบฟอร์มการลงทะเบียนหลัก

### POST `/api/register`
ลงทะเบียนผู้ใช้ใหม่

**Request Body:**
```json
{
  "name": "ชื่อผู้ใช้",
  "email": "user@example.com",
  "country": "TH"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "ลงทะเบียนสำเร็จ (Registration successful)",
  "data": {
    "id": 1,
    "name": "ชื่อผู้ใช้",
    "email": "user@example.com",
    "country": "TH"
  }
}
```

### GET `/api/registrations`
ดึงข้อมูลผู้ลงทะเบียนทั้งหมด

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "ชื่อผู้ใช้",
      "email": "user@example.com",
      "country": "TH",
      "created_at": "2025-08-22 05:19:11"
    }
  ],
  "count": 1
}
```

### GET `/api/health`
ตรวจสอบสถานะของเซิร์ฟเวอร์

## โครงสร้างไฟล์ (File Structure)

```
basicweb/
├── server.js              # เซิร์ฟเวอร์หลัก Express
├── database.js            # การจัดการฐานข้อมูล SQLite
├── package.json           # การตั้งค่า dependencies
├── registration.db        # ไฟล์ฐานข้อมูล SQLite (สร้างอัตโนมัติ)
└── public/
    ├── index.html         # หน้าแบบฟอร์มการลงทะเบียน
    ├── styles.css         # ไฟล์ CSS สำหรับการตกแต่ง
    └── script.js          # JavaScript สำหรับการทำงานของแบบฟอร์ม
```

## การตรวจสอบข้อมูล (Validation)

### ฝั่งเซิร์ฟเวอร์ (Server-side)
- ✅ ตรวจสอบว่าข้อมูลครบถ้วน
- ✅ ตรวจสอบรูปแบบอีเมล
- ✅ ตรวจสอบอีเมลซ้ำ

### ฝั่งผู้ใช้ (Client-side)
- ✅ ตรวจสอบความยาวของชื่อ (อย่างน้อย 2 ตัวอักษร)
- ✅ ตรวจสอบรูปแบบอีเมล
- ✅ ตรวจสอบการเลือกประเทศ

## ประเทศที่รองรับ (Supported Countries)
แอปพลิเคชันรองรับประเทศหลักในภูมิภาคเอเชียและทั่วโลก รวมถึง:
- ไทย (Thailand)
- สหรัฐอเมริกา (United States)
- ญี่ปุ่น (Japan)
- เกาหลีใต้ (South Korea)
- จีน (China)
- สิงคโปร์ (Singapore)
- และอื่นๆ

## การจัดการข้อผิดพลาด (Error Handling)
- การแสดงข้อความข้อผิดพลาดเป็นภาษาไทยและอังกฤษ
- การตรวจสอบอีเมลซ้ำ
- การแสดงสถานะการโหลด
- การจัดการข้อผิดพลาดการเชื่อมต่อ

## ข้อกำหนดของระบบ (System Requirements)
- Node.js (เวอร์ชัน 14 หรือสูงกว่า)
- npm หรือ yarn
- เว็บเบราว์เซอร์ที่รองรับ ES6+

## การพัฒนาเพิ่มเติม (Future Enhancements)
- [ ] การแก้ไขข้อมูลผู้ลงทะเบียน
- [ ] การลบข้อมูลผู้ลงทะเบียน
- [ ] การเพิ่มฟิลด์ข้อมูลอื่นๆ
- [ ] การส่งออกข้อมูลเป็น CSV/Excel
- [ ] การเพิ่มระบบการยืนยันตัวตน