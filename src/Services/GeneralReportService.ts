// services/GeneralReportService.ts
import axiosInstance from "../utils/axiosInstance";

export interface GeneralReport {
    patientId: string;
    heartRate: string;
    bloodPressure: string;
    bodyMassIndex: string;
    bloodSugar: string;
    weight: string;
    height: string;
}

export const GeneralReportService = {
    async getGeneralReports(patientId: string): Promise<GeneralReport> {
        const response = await axiosInstance.get(
            `/patients-prescriptions-management/patients/general-reports/${patientId}`
        );
        return response.data;
    },
};
