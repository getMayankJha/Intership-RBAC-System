export const decodeRole = (token: string): "student" | "mentor" | "admin" => {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role;
  };
  