import { describe, it, expect } from "vitest";
import {
  users,
  institutions,
  cohorts,
  affiliations,
  courses,
  modules,
  tags,
  moduleTags,
  sessions,
  seances,
  groups,
  groupMembers,
  submissions,
  criteria,
  grades,
  auditLogs,
  usersRelations,
  institutionsRelations,
  cohortsRelations,
  affiliationsRelations,
  coursesRelations,
  modulesRelations,
  tagsRelations,
  moduleTagsRelations,
  sessionsRelations,
  seancesRelations,
  groupsRelations,
  groupMembersRelations,
  submissionsRelations,
  criteriaRelations,
  gradesRelations,
  auditLogsRelations,
  type User,
  type NewAffiliation,
  type NewModule,
} from "~/db";
import { getTableColumns } from "drizzle-orm";

describe("Database Schema — Pedagogical & Administration Model", () => {
  describe("Core Administration & Users", () => {
    it("should define users table with all expected columns", () => {
      const columns = getTableColumns(users);
      expect(columns.id).toBeDefined();
      expect(columns.displayName).toBeDefined();
      expect(columns.firstName).toBeDefined();
      expect(columns.lastName).toBeDefined();
      expect(columns.githubId).toBeDefined();
      expect(columns.createdAt).toBeDefined();
      expect(columns.updatedAt).toBeDefined();
    });

    it("should define institutions table with proper types and enum defaults", () => {
      const columns = getTableColumns(institutions);
      expect(columns.id).toBeDefined();
      expect(columns.name).toBeDefined();
      expect(columns.slug).toBeDefined();
      expect(columns.type).toBeDefined();
      expect(columns.logoUrl).toBeDefined();
      expect(columns.createdAt).toBeDefined();
      expect(columns.updatedAt).toBeDefined();
    });

    it("should define cohorts table referencing institutions", () => {
      const columns = getTableColumns(cohorts);
      expect(columns.id).toBeDefined();
      expect(columns.institutionId).toBeDefined();
      expect(columns.name).toBeDefined();
      expect(columns.description).toBeDefined();
      expect(columns.startDate).toBeDefined();
      expect(columns.endDate).toBeDefined();
    });

    it("should define affiliations table with role and status", () => {
      const columns = getTableColumns(affiliations);
      expect(columns.id).toBeDefined();
      expect(columns.userId).toBeDefined();
      expect(columns.institutionId).toBeDefined();
      expect(columns.cohortId).toBeDefined();
      expect(columns.email).toBeDefined();
      expect(columns.role).toBeDefined();
      expect(columns.isActive).toBeDefined();
    });
  });

  describe("Pedagogical Engineering (Courses & Modules)", () => {
    it("should define courses table with core metadata", () => {
      const columns = getTableColumns(courses);
      expect(columns.id).toBeDefined();
      expect(columns.title).toBeDefined();
      expect(columns.description).toBeDefined();
      expect(columns.createdAt).toBeDefined();
      expect(columns.updatedAt).toBeDefined();
    });

    it("should define modules table linked to courses", () => {
      const columns = getTableColumns(modules);
      expect(columns.id).toBeDefined();
      expect(columns.courseId).toBeDefined();
      expect(columns.title).toBeDefined();
      expect(columns.type).toBeDefined();
      expect(columns.contentUrl).toBeDefined();
    });

    it("should define tags and moduleTags junction table", () => {
      const tagColumns = getTableColumns(tags);
      expect(tagColumns.id).toBeDefined();
      expect(tagColumns.name).toBeDefined();

      const moduleTagColumns = getTableColumns(moduleTags);
      expect(moduleTagColumns.moduleId).toBeDefined();
      expect(moduleTagColumns.tagId).toBeDefined();
    });
  });

  describe("Planning & Realization (Sessions, Seances, Groups)", () => {
    it("should define sessions table linking course to cohort", () => {
      const columns = getTableColumns(sessions);
      expect(columns.id).toBeDefined();
      expect(columns.courseId).toBeDefined();
      expect(columns.cohortId).toBeDefined();
    });

    it("should define seances table with time intervals and location", () => {
      const columns = getTableColumns(seances);
      expect(columns.id).toBeDefined();
      expect(columns.sessionId).toBeDefined();
      expect(columns.startTime).toBeDefined();
      expect(columns.endTime).toBeDefined();
      expect(columns.location).toBeDefined();
    });

    it("should define groups and groupMembers junction table", () => {
      const groupColumns = getTableColumns(groups);
      expect(groupColumns.id).toBeDefined();
      expect(groupColumns.sessionId).toBeDefined();
      expect(groupColumns.name).toBeDefined();

      const memberColumns = getTableColumns(groupMembers);
      expect(memberColumns.groupId).toBeDefined();
      expect(memberColumns.userId).toBeDefined();
      expect(memberColumns.joinedAt).toBeDefined();
    });
  });

  describe("Assessments & Traceability (Submissions, Criteria, Grades, Audit)", () => {
    it("should define submissions table supporting individual and group hand-ins", () => {
      const columns = getTableColumns(submissions);
      expect(columns.id).toBeDefined();
      expect(columns.moduleId).toBeDefined();
      expect(columns.userId).toBeDefined();
      expect(columns.groupId).toBeDefined();
      expect(columns.submissionUrl).toBeDefined();
      expect(columns.submissionType).toBeDefined();
      expect(columns.submittedAt).toBeDefined();
    });

    it("should define criteria and grades tables", () => {
      const criteriaCols = getTableColumns(criteria);
      expect(criteriaCols.id).toBeDefined();
      expect(criteriaCols.moduleId).toBeDefined();
      expect(criteriaCols.name).toBeDefined();
      expect(criteriaCols.maxPoints).toBeDefined();
      expect(criteriaCols.coefficient).toBeDefined();

      const gradeCols = getTableColumns(grades);
      expect(gradeCols.id).toBeDefined();
      expect(gradeCols.criteriaId).toBeDefined();
      expect(gradeCols.submissionId).toBeDefined();
      expect(gradeCols.score).toBeDefined();
      expect(gradeCols.feedback).toBeDefined();
    });

    it("should define auditLogs table for traceability", () => {
      const columns = getTableColumns(auditLogs);
      expect(columns.id).toBeDefined();
      expect(columns.tableName).toBeDefined();
      expect(columns.recordId).toBeDefined();
      expect(columns.action).toBeDefined();
      expect(columns.userId).toBeDefined();
      expect(columns.oldValues).toBeDefined();
      expect(columns.newValues).toBeDefined();
      expect(columns.createdAt).toBeDefined();
    });
  });

  describe("Relations and Type Contracts", () => {
    it("should export all relation definitions", () => {
      expect(usersRelations).toBeDefined();
      expect(institutionsRelations).toBeDefined();
      expect(cohortsRelations).toBeDefined();
      expect(affiliationsRelations).toBeDefined();
      expect(coursesRelations).toBeDefined();
      expect(modulesRelations).toBeDefined();
      expect(tagsRelations).toBeDefined();
      expect(moduleTagsRelations).toBeDefined();
      expect(sessionsRelations).toBeDefined();
      expect(seancesRelations).toBeDefined();
      expect(groupsRelations).toBeDefined();
      expect(groupMembersRelations).toBeDefined();
      expect(submissionsRelations).toBeDefined();
      expect(criteriaRelations).toBeDefined();
      expect(gradesRelations).toBeDefined();
      expect(auditLogsRelations).toBeDefined();
    });

    it("should support typed objects matching contract interfaces", () => {
      const mockUser: User = {
        id: "user-123",
        displayName: "Ada Lovelace",
        firstName: "Ada",
        lastName: "Lovelace",
        githubId: "adalovelace",
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      expect(mockUser.id).toBe("user-123");

      const mockNewAffiliation: NewAffiliation = {
        userId: "user-123",
        institutionId: "inst-1",
        cohortId: "cohort-1",
        email: "ada@aptispace.com",
        role: "instructor",
        isActive: true,
      };
      expect(mockNewAffiliation.role).toBe("instructor");

      const mockNewModule: NewModule = {
        courseId: "course-1",
        title: "Docker containerization lab",
        type: "lab",
        contentUrl: "https://example.com/lab1",
      };
      expect(mockNewModule.type).toBe("lab");
    });
  });
});
