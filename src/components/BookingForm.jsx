import { useState } from "react";
import "./BookingForm.css";

const AIRPORTS = [
  { value: "HAN", label: "Hà Nội (HAN)" },
  { value: "SGN", label: "Hồ Chí Minh (SGN)" },
  { value: "DAD", label: "Đà Nẵng (DAD)" },
  { value: "HPH", label: "Hải Phòng (HPH)" },
  { value: "HUI", label: "Huế (HUI)" },
  { value: "VCA", label: "Cần Thơ (VCA)" },
  { value: "PQC", label: "Phú Quốc (PQC)" },
  { value: "DLI", label: "Đà Lạt (DLI)" },
];

const initForm = {
  hoten: "",
  diachi: "",
  diTu: "",
  denNoi: "",
  chkDi: false,
  chkVe: false,
};

const initErrors = {
  hoten: "",
  diachi: "",
  diTu: "",
  denNoi: "",
  chieu: "",
};

export default function BookingForm() {
  const [form, setForm] = useState(initForm);
  const [errors, setErrors] = useState(initErrors);
  const [toast, setToast] = useState(false);

  /* ===== HANDLERS ===== */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Clear error on change
    if (name in errors) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (name === "chkDi" || name === "chkVe")
      setErrors((prev) => ({ ...prev, chieu: "" }));
  };

  /* ===== VALIDATE ===== */
  const validate = () => {
    const errs = { ...initErrors };
    let ok = true;

    if (form.hoten.trim().length < 5) {
      errs.hoten = "Họ tên phải có ít nhất 5 ký tự!";
      ok = false;
    }
    if (form.diachi.trim().length < 5) {
      errs.diachi = "Địa chỉ phải có ít nhất 5 ký tự!";
      ok = false;
    }
    if (!form.diTu) {
      errs.diTu = "Vui lòng chọn điểm đi!";
      ok = false;
    }
    if (!form.denNoi) {
      errs.denNoi = "Vui lòng chọn điểm đến!";
      ok = false;
    } else if (form.denNoi === form.diTu) {
      errs.denNoi = "Điểm đến không được trùng điểm đi!";
      ok = false;
    }
    if (!form.chkDi && !form.chkVe) {
      errs.chieu = "Vui lòng chọn ít nhất một chiều bay!";
      ok = false;
    }

    setErrors(errs);
    return ok;
  };

  /* ===== SUBMIT ===== */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setToast(true);
    setTimeout(() => {
      setToast(false);
      setForm(initForm);
      setErrors(initErrors);
    }, 3000);
  };

  /* ===== HELPERS ===== */
  const isValid = (field) => form[field] && !errors[field];
  const isInvalid = (field) => !!errors[field];

  return (
    <>
      {/* Toast */}
      <div className={`toast-success ${toast ? "show" : ""}`}>
        ✅ Đặt vé thành công! Chúc bạn chuyến đi vui vẻ ✈️
      </div>

      <div className="form-wrapper">
        <div className="modal-card">

          {/* Header */}
          <div className="modal-header-banner">
            <span className="banner-title">✈ Form đặt vé máy bay</span>
            <button
              type="button"
              className="btn-close-custom"
              onClick={() => { setForm(initForm); setErrors(initErrors); }}
            >✕</button>
          </div>

          {/* Alert */}
          <div className="alert-custom">
            <span>ℹ️</span>
            Vui lòng điền đầy đủ thông tin. Các trường có dấu{" "}
            <strong>*</strong> là bắt buộc.
          </div>

          {/* Form */}
          <div className="modal-body">
            <form onSubmit={handleSubmit} noValidate>

              {/* Họ tên */}
              <div className="form-group">
                <label>Họ tên <span className="required">*</span></label>
                <div className={`input-group-custom ${isInvalid("hoten") ? "is-invalid" : isValid("hoten") ? "is-valid" : ""}`}>
                  <span className="ig-prepend">👤</span>
                  <input
                    type="text"
                    name="hoten"
                    className="form-input"
                    placeholder="Họ tên"
                    value={form.hoten}
                    onChange={handleChange}
                    autoComplete="name"
                  />
                  <span className="ig-append">VNĐ</span>
                </div>
                {errors.hoten
                  ? <p className="help-text error">⚠ {errors.hoten}</p>
                  : <p className="help-text">Phải nhập ít nhất 5 ký tự, in hoa chữ cái đầu...</p>
                }
              </div>

              <div className="section-divider" />

              {/* Địa chỉ */}
              <div className="form-group">
                <label>Địa chỉ <span className="required">*</span></label>
                <input
                  type="text"
                  name="diachi"
                  className={`plain-input ${isInvalid("diachi") ? "is-invalid" : isValid("diachi") ? "is-valid" : ""}`}
                  placeholder="Nhập địa chỉ của bạn"
                  value={form.diachi}
                  onChange={handleChange}
                />
                {errors.diachi
                  ? <p className="help-text error">⚠ {errors.diachi}</p>
                  : <p className="help-text">Phải nhập ít nhất 5 ký tự, in hoa...</p>
                }
              </div>

              <div className="section-divider" />

              {/* Đi từ / Đến */}
              <div className="row-2col">
                <div className="form-group">
                  <label>Đi từ <span className="required">*</span></label>
                  <select
                    name="diTu"
                    className={`form-select-custom ${isInvalid("diTu") ? "is-invalid" : isValid("diTu") ? "is-valid" : ""}`}
                    value={form.diTu}
                    onChange={handleChange}
                  >
                    <option value="">-- Chọn điểm đi --</option>
                    {AIRPORTS.map((a) => (
                      <option key={a.value} value={a.value}>{a.label}</option>
                    ))}
                  </select>
                  {errors.diTu && <p className="help-text error">⚠ {errors.diTu}</p>}
                </div>

                <div className="form-group">
                  <label>Đến <span className="required">*</span></label>
                  <select
                    name="denNoi"
                    className={`form-select-custom ${isInvalid("denNoi") ? "is-invalid" : isValid("denNoi") ? "is-valid" : ""}`}
                    value={form.denNoi}
                    onChange={handleChange}
                  >
                    <option value="">-- Chọn điểm đến --</option>
                    {AIRPORTS.map((a) => (
                      <option key={a.value} value={a.value}>{a.label}</option>
                    ))}
                  </select>
                  {errors.denNoi && <p className="help-text error">⚠ {errors.denNoi}</p>}
                </div>
              </div>

              <div className="section-divider" />

              {/* Chiều đi */}
              <div className="form-group">
                <label>Chọn chiều đi (Khứ hồi) <span className="required">*</span></label>
                <div className="checkbox-group">
                  {[
                    { name: "chkDi", label: "✈ Đi" },
                    { name: "chkVe", label: "🔄 Về" },
                  ].map(({ name, label }) => (
                    <label key={name} className="checkbox-label">
                      <input
                        type="checkbox"
                        name={name}
                        checked={form[name]}
                        onChange={handleChange}
                      />
                      <span className="custom-check" />
                      {label}
                    </label>
                  ))}
                </div>
                {errors.chieu && <p className="help-text error">⚠ {errors.chieu}</p>}
              </div>

              <div className="section-divider" />

              {/* Submit */}
              <button type="submit" className="btn-submit">
                Đặt vé ngay <span className="plane">✈</span>
              </button>

            </form>
          </div>
        </div>
      </div>
    </>
  );
}
