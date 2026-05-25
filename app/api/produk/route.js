import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';

// ==========================================
// 1. GET: Tampil Produk (Semua Boleh Akses)
// ==========================================
export async function GET(request) {
  try {
    // --- GEMBOK KEAMANAN (SAMA DI SEMUA FUNGSI) ---
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ status: 'error', message: 'Akses Ditolak! Belum login.' }, { status: 401 });
    
    const token = authHeader.split(' ')[1]; 
    const [users] = await db.query('SELECT * FROM users WHERE token = ?', [token]);
    if (users.length === 0) return NextResponse.json({ status: 'error', message: 'Token tidak valid.' }, { status: 401 });
    // ----------------------------------------------

    // --- KODE ASLI GET ---
    const [rows] = await db.query('SELECT * FROM produk');
    return NextResponse.json({ status: 'success', data: rows });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}

// ==========================================
// 2. POST: Tambah Produk (Hanya Admin)
// ==========================================
export async function POST(request) {
  try {
    // --- GEMBOK KEAMANAN ---
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ status: 'error', message: 'Akses Ditolak! Belum login.' }, { status: 401 });
    
    const token = authHeader.split(' ')[1]; 
    const [users] = await db.query('SELECT * FROM users WHERE token = ?', [token]);
    if (users.length === 0) return NextResponse.json({ status: 'error', message: 'Token tidak valid.' }, { status: 401 });

    // CEK ROLE AUTORISASI: Tolak kalau bukan admin
    if (users[0].role !== 'admin') {
      return NextResponse.json({ status: 'error', message: 'Hanya Admin yang boleh menambah data!' }, { status: 403 });
    }
    // ----------------------------------------------

    // --- KODE ASLI POST ---
    const body = await request.json();
    const { nama_produk, harga, stok } = body;
    const [result] = await db.query(
      'INSERT INTO produk (nama_produk, harga, stok) VALUES (?, ?, ?)',
      [nama_produk, harga, stok]
    );
    return NextResponse.json({ status: 'success', message: 'Produk berhasil ditambahkan!' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}

// ==========================================
// 3. PUT: Edit Produk (Hanya Admin)
// ==========================================
export async function PUT(request) {
  try {
    // --- GEMBOK KEAMANAN ---
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ status: 'error', message: 'Akses Ditolak! Belum login.' }, { status: 401 });
    
    const token = authHeader.split(' ')[1]; 
    const [users] = await db.query('SELECT * FROM users WHERE token = ?', [token]);
    if (users.length === 0) return NextResponse.json({ status: 'error', message: 'Token tidak valid.' }, { status: 401 });

    if (users[0].role !== 'admin') return NextResponse.json({ status: 'error', message: 'Hanya Admin yang boleh edit!' }, { status: 403 });
    // ----------------------------------------------

    // --- KODE ASLI PUT ---
    const body = await request.json();
    const { id_produk, nama_produk, harga, stok } = body;
    await db.query(
      'UPDATE produk SET nama_produk=?, harga=?, stok=? WHERE id_produk=?',
      [nama_produk, harga, stok, id_produk]
    );
    return NextResponse.json({ status: 'success', message: 'Produk berhasil diupdate!' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}

// ==========================================
// 4. DELETE: Hapus Produk (Hanya Admin)
// ==========================================
export async function DELETE(request) {
  try {
    // --- GEMBOK KEAMANAN ---
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ status: 'error', message: 'Akses Ditolak! Belum login.' }, { status: 401 });
    
    const token = authHeader.split(' ')[1]; 
    const [users] = await db.query('SELECT * FROM users WHERE token = ?', [token]);
    if (users.length === 0) return NextResponse.json({ status: 'error', message: 'Token tidak valid.' }, { status: 401 });

    if (users[0].role !== 'admin') return NextResponse.json({ status: 'error', message: 'Hanya Admin yang boleh hapus!' }, { status: 403 });
    // ----------------------------------------------

    // --- KODE ASLI DELETE ---
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    await db.query('DELETE FROM produk WHERE id_produk=?', [id]);
    return NextResponse.json({ status: 'success', message: 'Produk berhasil dihapus!' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}