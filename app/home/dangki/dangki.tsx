export default function DangKyPage() {
  return (
    <>
      <link rel="stylesheet" href="/css/DangKy.css" />

      <div className="divcachdk" />

      <div className="divdk">
        <table className="tabledk">
          <tbody>
            <tr>
              <td colSpan={2}>
                <h1>ĐĂNG KÝ</h1>
              </td>
            </tr>

            <tr className="trchu">
              <td>Họ :</td>
              <td>
                <input type="text" />
              </td>
            </tr>

            <tr className="trchu">
              <td>Tên :</td>
              <td>
                <input type="text" />
              </td>
            </tr>

            <tr className="trchu">
              <td>Email :</td>
              <td>
                <input type="text" />
              </td>
            </tr>

            <tr className="trchu">
              <td>Mật khẩu :</td>
              <td>
                <input type="password" />
              </td>
            </tr>

            <tr className="trchudk">
              <td colSpan={2}>
                <button>Đăng ký</button>
                <button>Thoát</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="divcach" />
    </>
  );
}
