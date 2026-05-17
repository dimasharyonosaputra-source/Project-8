import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';

// 5. GET: Menampilkan semua pelanggan
export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM pelanggan');
    return NextResponse.json({ status: 'success', data: rows });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}

// 6. POST: Menambah pelanggan baru
export async function POST(request) {
  try {
    const body = await request.json();
    const { nama_pelanggan, alamat, no_telp } = body;
    const [result] = await db.query(
      'INSERT INTO pelanggan (nama_pelanggan, alamat, no_telp) VALUES (?, ?, ?)',
      [nama_pelanggan, alamat, no_telp]
    );
    return NextResponse.json({ status: 'success', message: 'Pelanggan berhasil ditambahkan!' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}

// 7. PUT: Mengedit data pelanggan
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id_pelanggan, nama_pelanggan, alamat, no_telp } = body;
    await db.query(
      'UPDATE pelanggan SET nama_pelanggan=?, alamat=?, no_telp=? WHERE id_pelanggan=?',
      [nama_pelanggan, alamat, no_telp, id_pelanggan]
    );
    return NextResponse.json({ status: 'success', message: 'Data pelanggan berhasil diupdate!' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}

// 8. DELETE: Menghapus pelanggan
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    await db.query('DELETE FROM pelanggan WHERE id_pelanggan=?', [id]);
    return NextResponse.json({ status: 'success', message: 'Pelanggan berhasil dihapus!' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}