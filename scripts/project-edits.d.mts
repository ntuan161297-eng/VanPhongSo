import type { ProjectEditInput, ProjectSnapshot, RegistryProject } from '../src/services/projectRegistry';

export class ProjectError extends Error {
  status: number;
  constructor(message: string, status?: number);
}

export function prepareRegistryEdit(data: ProjectSnapshot, input: ProjectEditInput): { project: RegistryProject; edit: object };
export function applyProjectEdit(project: RegistryProject, edit: object): void;
