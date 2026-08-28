// Branching Dialogue Graph Simulation Engine
import { DialogueGraph, DialogueNode, DialogueOption } from '../types';

export interface DialogueSessionState {
  currentNodeId: string;
  history: { speaker: string; text: string; chosenOptionText?: string }[];
  flags: Record<string, boolean>;
  isCompleted: boolean;
}

export class LocalDialogueEngine {
  /**
   * Initializes a new dialogue session
   */
  public static startSession(graph: DialogueGraph, initialFlags: Record<string, boolean> = {}): DialogueSessionState {
    const root = graph.nodes.find(n => n.id === graph.rootNodeId) || graph.nodes[0];
    const initialText = root ? root.text : 'Greetings traveler.';

    return {
      currentNodeId: root ? root.id : 'end',
      history: root ? [{ speaker: root.speaker, text: initialText }] : [],
      flags: { ...initialFlags },
      isCompleted: !root || !!root.isEndNode || root.options.length === 0,
    };
  }

  /**
   * Advances dialogue based on selected player option
   */
  public static selectOption(
    graph: DialogueGraph,
    currentState: DialogueSessionState,
    optionId: string
  ): DialogueSessionState {
    const currentNode = graph.nodes.find(n => n.id === currentState.currentNodeId);
    if (!currentNode) return { ...currentState, isCompleted: true };

    const selectedOpt = currentNode.options.find(o => o.id === optionId);
    if (!selectedOpt) return currentState;

    const nextFlags = { ...currentState.flags };
    if (selectedOpt.mutationSetFlag) {
      nextFlags[selectedOpt.mutationSetFlag] = true;
    }

    const nextNode = graph.nodes.find(n => n.id === selectedOpt.targetNodeId);

    const updatedHistory = [
      ...currentState.history,
      { speaker: 'Player', text: selectedOpt.text, chosenOptionText: selectedOpt.text },
    ];

    if (nextNode) {
      updatedHistory.push({ speaker: nextNode.speaker, text: nextNode.text });
    }

    const isFinished = !nextNode || !!nextNode.isEndNode || (nextNode.options && nextNode.options.length === 0);

    return {
      currentNodeId: nextNode ? nextNode.id : 'end',
      history: updatedHistory,
      flags: nextFlags,
      isCompleted: isFinished,
    };
  }
}
