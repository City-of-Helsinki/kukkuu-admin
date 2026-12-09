import dataProvider from '../../api/dataProvider';
import projectService from '../projects/projectService';
import {
  DEFAULT_UNAUTHORIZED_STORAGE,
  PERMISSION_STORAGE_VERSION,
  extractProfileData,
  getProjectPermissions,
  resolveAuthorization,
  type PermissionKey,
  type PermissionStorage,
  type Role,
  type UnauthorizedReason,
} from './authorizationUtils';

export const PERMISSIONS = 'permissions';

export type { Role, UnauthorizedReason };

export class AuthorizationService {
  private fetchRolePromise: Promise<void> | null = null;

  constructor() {
    this.fetchRole = this.fetchRole.bind(this);
    this.isAuthorized = this.isAuthorized.bind(this);
    this.getRole = this.getRole.bind(this);
    this.getUnauthorizedReason = this.getUnauthorizedReason.bind(this);
    this.clear = this.clear.bind(this);
    this.hasProjectPermission = this.hasProjectPermission.bind(this);
    this.canPublishWithinProject = this.canPublishWithinProject.bind(this);
    this.canManageEventGroupsWithinProject =
      this.canManageEventGroupsWithinProject.bind(this);
    this.canSendMessagesToAllRecipientsWithinProject =
      this.canSendMessagesToAllRecipientsWithinProject.bind(this);
    this.canViewFamiliesWithinProject =
      this.canViewFamiliesWithinProject.bind(this);
  }

  private get permissionStorage(): null | PermissionStorage {
    const storage = sessionStorage.getItem(PERMISSIONS);

    if (!storage) {
      return null;
    }

    const parsedStorage = JSON.parse(storage) as PermissionStorage;

    // Ignore permissions cached under a different authorization rules version
    // so a role granted under an older rule is not reused after a reload.
    if (parsedStorage.version !== PERMISSION_STORAGE_VERSION) {
      return null;
    }

    return parsedStorage;
  }

  async fetchRole(): Promise<void> {
    this.fetchRolePromise ??= this.performFetchRole().finally(() => {
      this.fetchRolePromise = null;
    });
    return await this.fetchRolePromise;
  }

  getRole(): Role | null {
    return this.permissionStorage?.role ?? null;
  }

  getUnauthorizedReason(): UnauthorizedReason | null {
    return this.permissionStorage?.unauthorizedReason ?? null;
  }

  isAuthorized(): boolean {
    return this.getRole() !== null;
  }

  clear() {
    sessionStorage.removeItem(PERMISSIONS);
  }

  hasProjectPermission(permission: PermissionKey, projectId?: string) {
    if (!projectId) {
      return null;
    }
    const projectPermissions = this.getProjectPermissions(projectId);
    return projectPermissions.includes(permission);
  }

  canPublishWithinProject(projectId?: string) {
    return this.hasProjectPermission('publish', projectId);
  }

  canManageEventGroupsWithinProject(projectId?: string) {
    return this.hasProjectPermission('manageEventGroups', projectId);
  }

  canSendMessagesToAllRecipientsWithinProject(projectId?: string) {
    return this.hasProjectPermission('canSendToAllInProject', projectId);
  }

  canViewFamiliesWithinProject(projectId?: string) {
    return this.hasProjectPermission('viewFamilies', projectId);
  }

  private async performFetchRole(): Promise<void> {
    try {
      const { data } = await dataProvider.getMyAdminProfile();
      const profile = extractProfileData(data);
      const { role, unauthorizedReason } = resolveAuthorization(profile);

      if (role === 'admin' && !projectService.projectId) {
        projectService.setDefaultProjectId(profile.projects);
      }

      this.setPermissionStorage({
        role,
        unauthorizedReason,
        projects: getProjectPermissions(profile.projects),
      });
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Failed to fetch user role/permissions', error);
      this.setPermissionStorage(DEFAULT_UNAUTHORIZED_STORAGE);
    }
  }

  private getProjectPermissions(projectId: string) {
    return this.permissionStorage?.projects[projectId] ?? [];
  }

  private setPermissionStorage(storage: Partial<PermissionStorage>) {
    const nextStorage = {
      ...this.permissionStorage,
      ...storage,
      version: PERMISSION_STORAGE_VERSION,
    };

    sessionStorage.setItem(PERMISSIONS, JSON.stringify(nextStorage));
  }
}

const authorizationService = new AuthorizationService();

export default authorizationService;
