import {
  Account,
  ContentIds,
  Graph,
  Id,
  IdUtils,
  type Op,
  type PropertiesParam,
  SystemIds,
} from '@graphprotocol/grc-20';
import { WORKS_AT_PROPERTY_ID } from '../constants.js';
import type { EntityItem, Network } from '../types.js';
import { GITHUB_URL_PROPERTY_ID, LINKEDIN_URL_PROPERTY_ID, X_URL_PROPERTY_ID } from './property-ids.js';

type CreateAccountSpaceParams = {
  accountAddress: string;
  name: string;
  githubUrl: string;
  xUrl: string;
  linkedinUrl: string;
  avatarData: { id: Id; ops: Op[]; cid: string } | undefined;
  worksAt: EntityItem[];
  skills: EntityItem[];
  network: Network;
};

export const createAccountSpace = async ({
  accountAddress,
  name,
  githubUrl,
  xUrl,
  linkedinUrl,
  avatarData,
  skills,
  worksAt,
  network,
}: CreateAccountSpaceParams) => {
  const spaceEntityId = IdUtils.generate();

  const ops: Op[] = [];

  const { accountId, ops: accountOps } = Account.make(accountAddress);
  ops.push(...accountOps);

  if (githubUrl || xUrl || linkedinUrl) {
    const values: PropertiesParam = [];
    if (githubUrl) {
      values.push({
        property: Id(GITHUB_URL_PROPERTY_ID),
        value: githubUrl,
      });
    }
    if (xUrl) {
      values.push({
        property: Id(X_URL_PROPERTY_ID),
        value: xUrl,
      });
    }
    if (linkedinUrl) {
      values.push({
        property: Id(LINKEDIN_URL_PROPERTY_ID),
        value: linkedinUrl,
      });
    }
    const { ops: updateEntityOps } = Graph.updateEntity({ id: spaceEntityId, values });
    ops.push(...updateEntityOps);
  }

  if (avatarData) {
    const { ops: avatarRelationOps } = Graph.createRelation({
      fromEntity: spaceEntityId,
      toEntity: avatarData.id,
      type: ContentIds.AVATAR_PROPERTY,
    });
    ops.push(...avatarData.ops, ...avatarRelationOps);
  }

  const { ops: relationOps } = Graph.createRelation({
    fromEntity: spaceEntityId,
    toEntity: accountId,
    type: SystemIds.ACCOUNTS_PROPERTY,
  });
  ops.push(...relationOps);

  const { ops: personRelationOps } = Graph.createRelation({
    fromEntity: spaceEntityId,
    type: SystemIds.TYPES_PROPERTY,
    toEntity: SystemIds.PERSON_TYPE,
  });
  ops.push(...personRelationOps);

  for (const skill of skills) {
    if (skill.ops) {
      ops.push(...skill.ops);
    }
    const { ops: skillRelationOps } = Graph.createRelation({
      fromEntity: spaceEntityId,
      toEntity: skill.id,
      type: ContentIds.SKILLS_PROPERTY,
    });
    ops.push(...skillRelationOps);
  }

  for (const worksAtItem of worksAt) {
    if (worksAtItem.ops) {
      ops.push(...worksAtItem.ops);
    }
    const { ops: worksAtRelationOps } = Graph.createRelation({
      fromEntity: spaceEntityId,
      toEntity: worksAtItem.id,
      type: WORKS_AT_PROPERTY_ID,
    });
    ops.push(...worksAtRelationOps);
  }

  const { id } = await Graph.createSpace({
    editorAddress: accountAddress,
    name,
    network,
    governanceType: 'PERSONAL',
    ops,
    spaceEntityId,
  });

  return {
    accountId,
    spaceId: String(id),
    spaceEntityId,
  };
};
