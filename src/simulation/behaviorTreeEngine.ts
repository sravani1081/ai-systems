// Visual Behavior Tree State Machine Evaluator
import { BehaviorNode, NPCBehaviorTree } from '../types';

export interface BehaviorExecutionContext {
  healthPct: number;
  enemyInSight: boolean;
  distanceToPlayer: number;
  isNightTime: boolean;
  inventoryFull: boolean;
}

export class LocalBehaviorTreeEngine {
  /**
   * Evaluates a behavior tree against current NPC world context
   */
  public static tickTree(tree: NPCBehaviorTree, context: BehaviorExecutionContext): { activeNodeId: string; status: 'SUCCESS' | 'FAILURE' | 'RUNNING'; actionTaken: string } {
    const nodeMap = new Map<string, BehaviorNode>();
    tree.nodes.forEach(n => nodeMap.set(n.id, n));

    const root = nodeMap.get(tree.rootNodeId) || tree.nodes[0];
    if (!root) {
      return { activeNodeId: 'none', status: 'FAILURE', actionTaken: 'Idle' };
    }

    return this.evaluateNode(root, nodeMap, context);
  }

  private static evaluateNode(
    node: BehaviorNode,
    nodeMap: Map<string, BehaviorNode>,
    context: BehaviorExecutionContext
  ): { activeNodeId: string; status: 'SUCCESS' | 'FAILURE' | 'RUNNING'; actionTaken: string } {
    if (node.type === 'Selector') {
      // Runs children in order until one succeeds
      for (const childId of node.childrenIds) {
        const child = nodeMap.get(childId);
        if (child) {
          const res = this.evaluateNode(child, nodeMap, context);
          if (res.status === 'SUCCESS' || res.status === 'RUNNING') {
            return res;
          }
        }
      }
      return { activeNodeId: node.id, status: 'FAILURE', actionTaken: 'None' };
    }

    if (node.type === 'Sequence') {
      // Runs children in order until one fails
      let lastAction = 'Sequence Execution';
      for (const childId of node.childrenIds) {
        const child = nodeMap.get(childId);
        if (child) {
          const res = this.evaluateNode(child, nodeMap, context);
          if (res.status === 'FAILURE') {
            return res;
          }
          lastAction = res.actionTaken;
        }
      }
      return { activeNodeId: node.id, status: 'SUCCESS', actionTaken: lastAction };
    }

    if (node.type === 'Condition') {
      let passed = true;
      if (node.conditionExpression?.includes('enemyInSight')) passed = context.enemyInSight;
      else if (node.conditionExpression?.includes('healthLow')) passed = context.healthPct < 0.3;
      else if (node.conditionExpression?.includes('isNight')) passed = context.isNightTime;

      return {
        activeNodeId: node.id,
        status: passed ? 'SUCCESS' : 'FAILURE',
        actionTaken: passed ? `Condition Passed (${node.name})` : `Condition Failed (${node.name})`,
      };
    }

    if (node.type === 'Action') {
      return {
        activeNodeId: node.id,
        status: 'SUCCESS',
        actionTaken: node.actionType || node.name,
      };
    }

    return { activeNodeId: node.id, status: 'SUCCESS', actionTaken: 'Idle' };
  }
}
