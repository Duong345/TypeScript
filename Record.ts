type Role1 = "ADMIN" | "USER" | "GUEST";

type RolePermissions = Record<Role1, number>;

const rolePermissions: RolePermissions = {
  ADMIN: 10,
  USER: 5,
  GUEST: 1,
};
function getPermissions(role: Role1): number {
  return rolePermissions[role];
}
