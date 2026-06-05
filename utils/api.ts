export const fetchWithToken = async (url: string, options: any = {}) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/home/dangnhap";
      return null;
    }

    const res = await fetch(url, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });

    if (res.status === 401 || res.status === 403) {
      localStorage.removeItem("token");
      window.location.href = "/home/dangnhap";
      return null;
    }

    return res;
  } catch (err) {
    console.error("Lỗi fetch:", err);
    return null;
  }
};
