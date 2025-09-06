import axiosInstance from "../utils/axiosInstance";

export const ProfileService = {
    async getUserDetails(id: string) {
        const response = await axiosInstance.get("/users/get-user-detail", { params: { id } });
        return response.data;
    },
};
