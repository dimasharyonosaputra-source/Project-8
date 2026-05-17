import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';

// 9. GET: Menampilkan semua daftar pesanan
export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM pesanan');
    return NextResponse.json({ status: 'success', data: rows });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}

// 10. POST: Membuat transaksi/pesanan baru
export async function POST(request) {
  try {
    const body = await request.json();
    const { no_invoice, id_pelanggan, tanggal_pesan, status_pesanan } = body;
    await db.query(
      'INSERT INTO pesanan (no_invoice, id_pelanggan, tanggal_pesan, status_pesanan) VALUES (?, ?, ?, ?)',
      [no_invoice, id_pelanggan, tanggal_pesan, status_pesanan]
    );
    return NextResponse.json({ status: 'success', message: 'Pesanan berhasil dibuat!' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}

// 11. PUT: Mengubah status pesanan
export async function PUT(request) {
  try {
    const body = await request.json();
    const { no_invoice, status_pesanan } = body;
    await db.query('UPDATE pesanan SET status_pesanan=? WHERE no_invoice=?', [status_pesanan, no_invoice]);
    return NextResponse.json({ status: 'success', message: 'Status pesanan berhasil diperbarui!' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}

// 12. DELETE: Membatalkan/Menghapus transaksi pesanan
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const invoice = searchParams.get('invoice');
    await db.query('DELETE FROM pesanan WHERE no_invoice=?', [invoice]);
    return NextResponse.json({ status: 'success', message: 'Pesanan berhasil dihapus!' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: String(error) }, { status: 500 });
  }
}