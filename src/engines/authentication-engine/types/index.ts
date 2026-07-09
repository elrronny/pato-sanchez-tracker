export type WorkspaceRole = 'owner' | 'viewer'

export interface WorkspaceMembership {
  workspaceId: string
  workspaceName: string
  role: WorkspaceRole
}
