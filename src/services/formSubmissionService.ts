// Form Submission Service
// Handles form data submission and processing

export interface FormSubmissionData {
  formType: 'learner_inquiry' | 'instructor_inquiry' | 'contact' | 'newsletter' | 'booking_request';
  name: string;
  email: string;
  phone?: string;
  message?: string;
  formData: Record<string, unknown>;
  submissionSource: string;
}

export interface SubmissionResponse {
  success: boolean;
  message: string;
  submissionId?: string;
  errors?: Record<string, string>;
}

export interface FormSubmission {
  id: string;
  formType: 'learner_inquiry' | 'instructor_inquiry' | 'contact' | 'newsletter' | 'booking_request';
  name: string;
  email: string;
  phone?: string;
  message?: string;
  formData: Record<string, unknown>;
  submissionSource: string;
  status: string;
  submissionDate: string;
  ipAddress?: string;
  userAgent?: string;
  updatedAt?: string;
}

class FormSubmissionService {
  private baseUrl: string;

  constructor() {
    // In a real app, this would come from environment variables
    this.baseUrl = import.meta.env.REACT_APP_API_URL || 'http://localhost:3001/api';
  }

  async submitForm(data: FormSubmissionData): Promise<SubmissionResponse> {
    try {
      // For demo purposes, simulate API call with local storage
      const submission = {
        id: this.generateId(),
        ...data,
        status: 'new',
        submissionDate: new Date().toISOString(),
        ipAddress: '127.0.0.1', // Would be captured on backend
        userAgent: navigator.userAgent
      };

      // Store in local storage for demo (in real app, this would be an API call)
      const submissions = this.getStoredSubmissions();
      submissions.push(submission);
      localStorage.setItem('form_submissions', JSON.stringify(submissions));

      // Simulate API delay
      await this.delay(1000);

      return {
        success: true,
        message: 'Your submission has been received successfully. We will contact you soon!',
        submissionId: submission.id
      };
    } catch (error) {
      console.error('Form submission error:', error);
      return {
        success: false,
        message: 'There was an error submitting your form. Please try again.',
        errors: { general: 'Submission failed' }
      };
    }
  }

  async getLearnerSubmissions(): Promise<FormSubmission[]> {
    const submissions = this.getStoredSubmissions();
    return submissions.filter(s => s.formType === 'learner_inquiry');
  }

  async getInstructorSubmissions(): Promise<FormSubmission[]> {
    const submissions = this.getStoredSubmissions();
    return submissions.filter(s => s.formType === 'instructor_inquiry');
  }

  async getAllSubmissions(): Promise<FormSubmission[]> {
    return this.getStoredSubmissions();
  }

  async updateSubmissionStatus(submissionId: string, status: string): Promise<SubmissionResponse> {
    try {
      const submissions = this.getStoredSubmissions();
      const index = submissions.findIndex(s => s.id === submissionId);
      
      if (index === -1) {
        return {
          success: false,
          message: 'Submission not found'
        };
      }

      submissions[index].status = status;
      submissions[index].updatedAt = new Date().toISOString();
      
      localStorage.setItem('form_submissions', JSON.stringify(submissions));

      return {
        success: true,
        message: 'Submission status updated successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: 'Error updating submission status'
      };
    }
  }

  private getStoredSubmissions(): FormSubmission[] {
    try {
      const stored = localStorage.getItem('form_submissions');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private generateId(): string {
    return 'sub_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Validation methods
  validateLearnerForm(formData: Record<string, unknown>): { isValid: boolean; errors: Record<string, string> } {
    const errors: Record<string, string> = {};

    if (!formData.firstName || typeof formData.firstName !== 'string' || !formData.firstName.trim()) {
      errors.firstName = 'First name is required';
    }

    if (!formData.lastName || typeof formData.lastName !== 'string' || !formData.lastName.trim()) {
      errors.lastName = 'Last name is required';
    }

    if (!formData.email || typeof formData.email !== 'string' || !formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.phone || typeof formData.phone !== 'string' || !formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    }

    if (!formData.dateOfBirth || typeof formData.dateOfBirth !== 'string') {
      errors.dateOfBirth = 'Date of birth is required';
    } else {
      const age = this.calculateAge(formData.dateOfBirth);
      if (age < 17) {
        errors.dateOfBirth = 'You must be at least 17 years old to learn to drive';
      }
    }

    if (!formData.preferredTransmission || typeof formData.preferredTransmission !== 'string') {
      errors.preferredTransmission = 'Please select your preferred transmission type';
    }

    if (!formData.password || typeof formData.password !== 'string') {
      errors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters long';
    }

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.termsAccepted || typeof formData.termsAccepted !== 'boolean' || !formData.termsAccepted) {
      errors.termsAccepted = 'You must accept the terms and conditions';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  validateInstructorForm(formData: Record<string, unknown>): { isValid: boolean; errors: Record<string, string> } {
    const errors: Record<string, string> = {};

    if (!formData.firstName || typeof formData.firstName !== 'string' || !formData.firstName.trim()) {
      errors.firstName = 'First name is required';
    }

    if (!formData.lastName || typeof formData.lastName !== 'string' || !formData.lastName.trim()) {
      errors.lastName = 'Last name is required';
    }

    if (!formData.email || typeof formData.email !== 'string' || !formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.adiNumber || typeof formData.adiNumber !== 'string' || !formData.adiNumber.trim()) {
      errors.adiNumber = 'ADI number is required';
    }

    if (!formData.yearsExperience || typeof formData.yearsExperience !== 'number' || formData.yearsExperience < 1) {
      errors.yearsExperience = 'Years of experience is required and must be at least 1';
    }

    if (!formData.hourlyRate || typeof formData.hourlyRate !== 'number' || formData.hourlyRate < 10) {
      errors.hourlyRate = 'Hourly rate is required and must be at least £10';
    }

    if (!formData.transmissionType || typeof formData.transmissionType !== 'string') {
      errors.transmissionType = 'Transmission type is required';
    }

    if (!formData.serviceAreas || !Array.isArray(formData.serviceAreas) || formData.serviceAreas.length === 0) {
      errors.serviceAreas = 'At least one service area is required';
    }

    if (!formData.termsAccepted || typeof formData.termsAccepted !== 'boolean' || !formData.termsAccepted) {
      errors.termsAccepted = 'You must accept the terms and conditions';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  private calculateAge(birthDate: string): number {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  }
}

export const formSubmissionService = new FormSubmissionService();