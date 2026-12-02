import "./Profile.css";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fullName =
    user.full_name || user.fullName || user.name || "Chưa cập nhật";

  const username = user.username || "Chưa cập nhật";
  const email = user.email || "Chưa cập nhật";
  const phone = user.phone || user.phone_number || "Chưa cập nhật";
  const role = user.role || "Admin";

  const avatarText = (fullName !== "Chưa cập nhật" ? fullName : username)
    .charAt(0)
    .toUpperCase();

  return (
    <div className="profile-page">
      <div className="profile-page-header">
        <div>
          <h1>Hồ sơ cá nhân</h1>
          <p>Thông tin tài khoản quản trị hệ thống</p>
        </div>
      </div>

      <div className="profile-card">
        <div className="profile-card-header">
          <div className="profile-avatar">{avatarText}</div>

          <div className="profile-user-heading">
            <h2>{fullName}</h2>
            <span className="profile-role">{role}</span>
            <p>{email}</p>
          </div>
        </div>

        <div className="profile-divider" />

        <h3>Thông tin tài khoản</h3>

        <div className="profile-information">
          <div className="profile-information-item">
            <span>Họ và tên</span>
            <strong>{fullName}</strong>
          </div>

          <div className="profile-information-item">
            <span>Tên đăng nhập</span>
            <strong>{username}</strong>
          </div>

          <div className="profile-information-item">
            <span>Email</span>
            <strong>{email}</strong>
          </div>

          <div className="profile-information-item">
            <span>Số điện thoại</span>
            <strong>{phone}</strong>
          </div>

          <div className="profile-information-item">
            <span>Vai trò</span>
            <strong className="profile-role-text">{role}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
