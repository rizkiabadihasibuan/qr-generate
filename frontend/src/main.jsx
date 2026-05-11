import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import QRCode from 'qrcode';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';

const API_URL = 'http://localhost/qr-code-generator-project/backend/api';

function App() {
  const [text, setText] = useState('');
  const [title, setTitle] = useState('');
  const [qrImage, setQrImage] = useState('');
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentName, setPaymentName] = useState('');
  const [qrType, setQrType] = useState('text');

  const loadHistory = async () => {
    try {
      const res = await fetch(`${API_URL}/list.php`);
      const data = await res.json();
      setHistory(data.data || []);
    } catch {
      setMessage('Gagal mengambil data riwayat dari backend.');
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const generateQR = async (e) => {
    e.preventDefault();

    if (qrType === 'text' && !text.trim()) {
      setMessage('Isi teks atau URL terlebih dahulu.');
      return;
    }

    if (qrType === 'payment' && (!paymentName.trim() || !amount.trim())) {
      setMessage('Isi nama penerima dan nominal pembayaran terlebih dahulu.');
      return;
    }

    try {
      const qrContent =
        qrType === 'payment'
          ? `PAYMENT QR
Nama Penerima: ${paymentName}
Nominal: Rp${amount}
Catatan: ${text || '-'}`
          : text;

      const image = await QRCode.toDataURL(qrContent, {
        width: 260,
        margin: 2
      });

      setQrImage(image);
      setMessage(
        qrType === 'payment'
          ? 'QR Payment berhasil dibuat.'
          : 'QR Code berhasil dibuat.'
      );

      await fetch(`${API_URL}/save.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title || (qrType === 'payment' ? 'QR Payment' : 'QR Code'),
          content: qrContent,
          qr_image: image
        })
      });

      setTitle('');
      setText('');
      setAmount('');
      setPaymentName('');
      loadHistory();
    } catch {
      setMessage('Terjadi kesalahan saat membuat QR Code.');
    }
  };

  const deleteItem = async (id) => {
    await fetch(`${API_URL}/delete.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    loadHistory();
  };

  return (
  <div className="page-wrapper">
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <span className="navbar-brand fw-bold">
          QR<span className="brand-blue">Craft</span>
        </span>
        <span className="badge bg-primary rounded-pill">
          QR Generator Web
        </span>
      </div>
    </nav>

    <main className="container py-5">
      <section className="hero-section text-center mb-5">
        <h1 className="fw-bold hero-title">
          Generate QR Code
        </h1>
        <p className="hero-text">
          
        </p>
      </section>

      <div className="row g-4 align-items-start">
        <div className="col-lg-5">
          <div className="generator-card">
            <div className="card-header-custom">
              <h3 className="fw-bold mb-1">Buat QR Code</h3>
              <p className="text-muted mb-0">
                Masukkan data lalu generate QR.
              </p>
            </div>

            {message && (
              <div className="alert alert-primary custom-alert">
                {message}
              </div>
            )}

            <form onSubmit={generateQR}>
              <div className="mb-3">
                <label className="form-label">Jenis QR</label>
                <select
                  className="form-control"
                  value={qrType}
                  onChange={(e) => setQrType(e.target.value)}
                >
                  <option value="text">Teks / URL</option>
                  <option value="payment">Payment</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Judul</label>
                <input
                  className="form-control"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Website Kampus"
                />
              </div>

              {qrType === 'payment' && (
                <>
                  <div className="mb-3">
                    <label className="form-label">Nama Penerima</label>
                    <input
                      className="form-control"
                      value={paymentName}
                      onChange={(e) => setPaymentName(e.target.value)}
                      placeholder="Contoh: Bestam Store"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Nominal Pembayaran</label>
                    <input
                      type="number"
                      className="form-control"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Contoh: 25000"
                    />
                  </div>
                </>
              )}

              <div className="mb-3">
                <label className="form-label">
                  {qrType === 'payment' ? 'Catatan Pembayaran' : 'Teks / URL'}
                </label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={
                    qrType === 'payment'
                      ? 'Contoh: Pembayaran makanan'
                      : 'Masukkan teks atau link...'
                  }
                />
              </div>

              <button className="btn btn-primary w-100 generate-button">
                Generate QR Code
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="preview-card mb-4">
            <h3 className="fw-bold mb-3">Preview QR</h3>

            {qrImage ? (
              <div className="qr-preview-box text-center">
                <img src={qrImage} alt="QR Code" className="qr-preview-img" />
                <br />
                <a
                  className="btn btn-success mt-3"
                  href={qrImage}
                  download="qrcode.png"
                >
                  Download QR
                </a>
              </div>
            ) : (
              <div className="empty-preview text-center">
                <div className="empty-icon">▦</div>
                <p className="text-muted mb-0">
                  QR Code akan muncul di sini.
                </p>
              </div>
            )}
          </div>

          <div className="history-section">
            <h3 className="fw-bold mb-3">Riwayat QR Code</h3>

            <div className="row g-3">
              {history.length === 0 && (
                <p className="text-muted">Belum ada data QR Code.</p>
              )}

              {history.map((item) => (
                <div className="col-md-6" key={item.id}>
                  <div className="history-card">
                    <img
                      src={item.qr_image}
                      alt={item.title}
                      className="qr-small"
                    />

                    <div className="history-info">
                      <h6 className="fw-bold mb-1">
                        {item.title || 'Tanpa Judul'}
                      </h6>

                      <p className="small text-muted content-text">
                        {item.content}
                      </p>

                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => deleteItem(item.id)}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </main>
  </div>
);
}

createRoot(document.getElementById('root')).render(<App />);