export  type userRole = "Customer" | "Admin";

export type JwtPayload = {
    userId:string;
    role:userRole;
};