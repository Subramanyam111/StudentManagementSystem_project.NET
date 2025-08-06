import React, { useState } from 'react';
import { StudentFormData } from '../types/Student';
import { indianCourses } from '../data/courses';

interface StudentFormProps {
  onSubmit: (data: StudentFormData) => void;
  onCancel: () => void;
}

interface FormErrors {
  name?: string;
  course?: string;
  age?: string;
}

export const StudentForm: React.FC<StudentFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<StudentFormData>({
    name: '',
    course: '',
    age: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [courseSearch, setCourseSearch] = useState('');
  const [showCourseDropdown, setShowCourseDropdown] = useState(false);
  const [filteredCourses, setFilteredCourses] = useState<string[]>([]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length > 100) {
      newErrors.name = 'Name must be 100 characters or less';
    }
    
    // Course validation
    if (!formData.course.trim()) {
      newErrors.course = 'Course is required';
    } else if (formData.course.trim().length > 100) {
      newErrors.course = 'Course must be 100 characters or less';
    }
    
    // Age validation (optional)
    if (formData.age && formData.age.trim()) {
      const age = parseInt(formData.age);
      if (isNaN(age) || age < 1 || age > 150) {
        newErrors.age = 'Please enter a valid age (1-150)';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCourseSearch = (value: string) => {
    setCourseSearch(value);
    
    if (value.trim() === '') {
      setFilteredCourses([]);
      setShowCourseDropdown(false);
      return;
    }
    
    const filtered = indianCourses.filter(course =>
      course.toLowerCase().includes(value.toLowerCase())
    );
    
    setFilteredCourses(filtered);
    setShowCourseDropdown(filtered.length > 0);
  };

  const handleCourseSelect = (course: string) => {
    setFormData(prev => ({ ...prev, course }));
    setCourseSearch(course);
    setShowCourseDropdown(false);
    
    // Clear error when course is selected
    if (errors.course) {
      setErrors(prev => ({ ...prev, course: undefined }));
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await onSubmit(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof StudentFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  return (
    <div>
      <div className="d-flex align-items-center mb-4">
        <button
          className="btn btn-link text-decoration-none p-0 me-3"
          onClick={onCancel}
        >
          <i className="bi bi-arrow-left fs-5"></i>
        </button>
        <div>
          <h2 className="h4 mb-1">Add New Student</h2>
          <p className="text-muted mb-0">Enter student information below</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          <div className="col-md-6">
            <label htmlFor="name" className="form-label fw-semibold">
              Full Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              id="name"
              placeholder="Enter student's full name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              disabled={isSubmitting}
            />
            {errors.name && (
              <div className="invalid-feedback">{errors.name}</div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="course" className="form-label fw-semibold">
              Course <span className="text-danger">*</span>
            </label>
            <div className="position-relative">
              <input
                type="text"
                className={`form-control ${errors.course ? 'is-invalid' : ''}`}
                id="course"
                placeholder="Search and select a course..."
                value={courseSearch}
                onChange={(e) => {
                  handleCourseSearch(e.target.value);
                  handleInputChange('course', e.target.value);
                }}
                onFocus={() => {
                  if (courseSearch && filteredCourses.length > 0) {
                    setShowCourseDropdown(true);
                  }
                }}
                onBlur={() => {
                  // Delay hiding dropdown to allow for clicks
                  setTimeout(() => setShowCourseDropdown(false), 200);
                }}
                disabled={isSubmitting}
                autoComplete="off"
              />
              
              {showCourseDropdown && (
                <div className="position-absolute w-100 bg-white border border-top-0 rounded-bottom shadow-sm" 
                     style={{ zIndex: 1000, maxHeight: '200px', overflowY: 'auto' }}>
                  {filteredCourses.map((course, index) => (
                    <div
                      key={course}
                      className="px-3 py-2 cursor-pointer border-bottom"
                      style={{ 
                        cursor: 'pointer',
                        backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#e9ecef';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#f8f9fa' : 'white';
                      }}
                      onClick={() => handleCourseSelect(course)}
                    >
                      <small className="text-muted d-block">
                        {course.includes('Engineering') ? '🔧 Engineering' :
                         course.includes('B.Sc') || course.includes('M.Sc') ? '🔬 Science' :
                         course.includes('B.Com') || course.includes('BBA') || course.includes('MBA') ? '💼 Commerce' :
                         course.includes('BA') || course.includes('MA') ? '📚 Arts' :
                         course.includes('BCA') || course.includes('MCA') || course.includes('PGDCA') ? '💻 Computer/IT' :
                         course.includes('Diploma') ? '📜 Diploma' :
                         course.includes('B.Pharm') || course.includes('Nursing') || course.includes('Physiotherapy') ? '🏥 Medical' : '🎓 Other'}
                      </small>
                      <div className="fw-medium">{course}</div>
                    </div>
                  ))}
                  
                  {filteredCourses.length === 0 && courseSearch && (
                    <div className="px-3 py-2 text-muted">
                      <i className="bi bi-search me-2"></i>
                      No courses found matching "{courseSearch}"
                    </div>
                  )}
                </div>
              )}
              
              <div className="form-text">
                <i className="bi bi-info-circle me-1"></i>
                Start typing to search from {indianCourses.length} available courses
              </div>
            </div>
            {errors.course && (
              <div className="invalid-feedback">{errors.course}</div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="age" className="form-label fw-semibold">
              Age <span className="text-muted">(Optional)</span>
            </label>
            <input
              type="number"
              className={`form-control ${errors.age ? 'is-invalid' : ''}`}
              id="age"
              placeholder="Enter age"
              min="1"
              max="150"
              value={formData.age}
              onChange={(e) => handleInputChange('age', e.target.value)}
              disabled={isSubmitting}
            />
            {errors.age && (
              <div className="invalid-feedback">{errors.age}</div>
            )}
          </div>
        </div>

        <div className="d-flex gap-3 mt-5 pt-3 border-top">
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Adding Student...
              </>
            ) : (
              <>
                <i className="bi bi-plus-circle me-2"></i>
                Add Student
              </>
            )}
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary btn-lg"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            <i className="bi bi-x-circle me-2"></i>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};