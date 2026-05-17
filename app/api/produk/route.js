import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';

// 1. ENDPOINT GET: Untuk menampilkan semua data produk
export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM produk');
    return NextResponse.json({ status: 'success', data: rows });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}

// 2. ENDPOINT POST: Untuk menambah data produk baru
export async function POST(request) {
  try {
    const body = await request.json();
    const { nama_produk, harga, stok } = body;
    const [result] = await db.query(
      'INSERT INTO produk (nama_produk, harga, stok) VALUES (?, ?, ?)',
      [nama_produk, harga, stok]
    );
    return NextResponse.json({ 
      status: 'success', 
      message: 'Produk berhasil ditambahkan!',
      data_baru: { id: result.insertId, nama_produk, harga, stok }
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}

// 3. ENDPOINT PUT: Untuk mengedit data produk
export async function PUT(request) {
  try {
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

// 4. ENDPOINT DELETE: Untuk menghapus produk
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id'); // Mengambil ID dari URL: /api/produk?id=1
    await db.query('DELETE FROM produk WHERE id_produk=?', [id]);
    return NextResponse.json({ status: 'success', message: 'Produk berhasil dihapus!' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}