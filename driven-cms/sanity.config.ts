import {defineConfig} from 'sanity';
import {structureTool} from 'sanity/structure';
import {visionTool} from '@sanity/vision';
import {singletonTools} from 'sanity-plugin-singleton-tools';
import {schemaTypes} from './schemaTypes';
import {RocketIcon} from '@sanity/icons';
import {RobotIcon} from '@sanity/icons';

export default defineConfig([
  {
    projectId: 'nmbqfl7z',
    dataset: 'production',
    name: 'production-workspace',
    basePath: '/production',
    title: 'DrivenWebCom - Production Workspace',
    subtitle: 'production',
    icon: RocketIcon,
    plugins: [structureTool(), visionTool(), singletonTools()],

    schema: {
      types: schemaTypes,
    },
  },
  {
    projectId: 'nmbqfl7z',
    dataset: 'test',
    name: 'test-workspace',
    basePath: '/test',
    title: 'DrivenWebCom - Test Workspace',
    subtitle: 'test',
    icon: RobotIcon,
    plugins: [structureTool(), visionTool(), singletonTools()],

    schema: {
      types: schemaTypes,
    },
  },
]);
