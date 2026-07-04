export default function Login() {
  return (
    <div
      style={{
        width: "320px",
        background: "#111",
        padding: "20px",
        borderRadius: "15px",
        marginTop: "30px",
      }}
    >
      <h2 style={{ color: "#00ff88", textAlign: "center" }}>
        تسجيل الدخول
      </h2>

      <input
        type="email"
        placeholder="البريد الإلكتروني"
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "15px",
          borderRadius: "8px",
        }}
      />

      <input
        type="password"
        placeholder="كلمة المرور"
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "10px",
          borderRadius: "8px",
        }}
      />

      <button
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "20px",
          background: "#00ff88",
          border: "none",
          borderRadius: "8px",
          fontWeight: "bold",
        }}
      >
        دخول
      </button>
    </div>
  );
}