import { User } from '../types';

export function isAdmin(user: User | null | undefined): boolean {
  return user?.role === 'admin';
}

export function isControlMember(user: User | null | undefined): boolean {
  return user?.role === 'control_member';
}

export function isAttendanceOfficer(user: User | null | undefined): boolean {
  return user?.role === 'attendance_officer';
}

export function isTeacher(user: User | null | undefined): boolean {
  return user?.role === 'teacher';
}

export function getAssignedSubjectIds(user: User | null | undefined): string[] {
  if (!user) return [];
  const ids = new Set<string>();
  if (Array.isArray(user.permissions?.assignedSubjects)) {
    user.permissions.assignedSubjects.forEach((id) => {
      if (id) ids.add(id);
    });
  }
  if (user.assignedSubjectId) {
    ids.add(user.assignedSubjectId);
  }
  return Array.from(ids);
}

export function canReviewAccountRequests(user: User | null | undefined): boolean {
  return isAdmin(user);
}

export function canManageUsers(user: User | null | undefined): boolean {
  return isAdmin(user);
}

export function canViewSettings(user: User | null | undefined): boolean {
  return isAdmin(user) || isControlMember(user);
}

export function canViewDashboard(user: User | null | undefined): boolean {
  return !isAttendanceOfficer(user);
}

export function canViewStudents(user: User | null | undefined): boolean {
  return !isAttendanceOfficer(user);
}

export function canManageStudents(user: User | null | undefined): boolean {
  if (!user) return false;
  if (isAdmin(user) || isControlMember(user)) return true;
  return false;
}

export function canViewAttendance(user: User | null | undefined): boolean {
  return !!user;
}

export function canTakeAttendance(user: User | null | undefined): boolean {
  if (!user) return false;
  if (isAdmin(user) || isControlMember(user) || isAttendanceOfficer(user)) return true;
  return !!user.permissions?.takeAttendance;
}

export function canViewGrades(user: User | null | undefined): boolean {
  if (!user) return false;
  if (isAttendanceOfficer(user)) return false;
  if (isAdmin(user) || isControlMember(user) || isTeacher(user)) return true;
  return !!user.permissions?.manageGrades;
}

export function canManageAllSubjects(user: User | null | undefined): boolean {
  return isAdmin(user) || isControlMember(user);
}

export function canAccessSubject(user: User | null | undefined, subjectId: string): boolean {
  if (!user) return false;
  if (isAdmin(user) || isControlMember(user)) return true;
  if (isTeacher(user)) {
    return getAssignedSubjectIds(user).includes(subjectId);
  }
  return false;
}

export function canViewAssessments(user: User | null | undefined): boolean {
  if (!user || isAttendanceOfficer(user)) return false;
  return true;
}

export function canViewDiscipline(user: User | null | undefined): boolean {
  if (!user || isAttendanceOfficer(user)) return false;
  return true;
}

export function canViewReports(user: User | null | undefined): boolean {
  if (!user || isAttendanceOfficer(user)) return false;
  return true;
}

export function getRoleLabelArabic(user: User | null | undefined): string {
  if (!user) return '';
  switch (user.role) {
    case 'admin':
      return 'مدير النظام والكنترول';
    case 'control_member':
      return 'عضو كنترول';
    case 'attendance_officer':
      return 'مسؤول شؤون الطلبة (الحضور والغياب)';
    case 'teacher':
      return user.assignedSubjectName || user.permissions?.assignedSubjectName
        ? `معلم ${user.assignedSubjectName || user.permissions?.assignedSubjectName}`
        : 'معلم مادة';
    case 'counselor':
      return 'أخصائي اجتماعي';
    default:
      return 'مستخدم';
  }
}
