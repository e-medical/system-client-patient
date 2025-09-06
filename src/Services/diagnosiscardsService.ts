import axiosInstance from "../utils/axiosInstance";

export const diagnosiscardsService = {
    async getDiagnosisCards(patientId: string, data: any) {
        const response = await axiosInstance.put(
            `patients-prescriptions-management/patients/diagnosis-cards/${patientId}`,
            data
        );
        return response.data;
    },
};
