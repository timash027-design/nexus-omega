export class Cognition {
  analyze(task: any) {
    return {
      entities: this.extractEntities(task.description || ""),
      constraints: this.extractConstraints(task),
      goal: task.goal,
      baseCost: task.baseCost || 1000,
      baseGain: task.baseGain || 5000
    };
  }

  extractEntities(text: string) {
    return text.split(" ").filter(t => t.length > 3); // upgradeable NLP layer
  }

  extractConstraints(task: any) {
    return task.constraints || [];
  }
}
