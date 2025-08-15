import type { JsonPath } from '@/types/json';

export interface TreeNavigationState {
  highlightedField: string | null;
  expandedPaths: Set<string>;
}

export class TreeNavigation {
  private highlightedField: string | null = null;
  private highlightTimeout: ReturnType<typeof setTimeout> | null = null;

  // Extrai todos os caminhos pai de um caminho específico
  getParentPaths(path: string): string[] {
    const parents: string[] = [];
    const parts = path.split('.');
    
    for (let i = 1; i <= parts.length; i++) {
      parents.push(parts.slice(0, i).join('.'));
    }
    
    // Também considera caminhos de array [index]
    const arrayMatches = path.match(/\[[^\]]+\]/g);
    if (arrayMatches) {
      let currentPath = '';
      const segments = path.split(/(\[[^\]]+\]|\.[^.\[]+)/);
      
      for (const segment of segments) {
        if (segment && segment !== '') {
          if (segment.startsWith('[')) {
            currentPath += segment;
          } else if (segment.startsWith('.')) {
            currentPath += segment;
          } else {
            currentPath = segment;
          }
          
          if (currentPath && !parents.includes(currentPath)) {
            parents.push(currentPath);
          }
        }
      }
    }
    
    return parents.filter(p => p !== path);
  }

  // Auto-expande todos os caminhos necessários para mostrar um campo
  expandPathToField(path: string, currentExpanded: Set<string>): Set<string> {
    const newExpanded = new Set(currentExpanded);
    const parentPaths = this.getParentPaths(path);
    
    parentPaths.forEach(parentPath => {
      newExpanded.add(parentPath);
    });
    
    return newExpanded;
  }

  // Define um campo como destacado temporariamente
  setHighlightedField(path: string): void {
    this.highlightedField = path;
    
    // Remove o destaque após 3 segundos
    if (this.highlightTimeout) {
      clearTimeout(this.highlightTimeout);
    }
    
    this.highlightTimeout = setTimeout(() => {
      this.highlightedField = null;
    }, 3000);
  }

  // Verifica se um campo está destacado
  isFieldHighlighted(path: string): boolean {
    return this.highlightedField === path;
  }

  // Limpa o destaque manualmente
  clearHighlight(): void {
    if (this.highlightTimeout) {
      clearTimeout(this.highlightTimeout);
      this.highlightTimeout = null;
    }
    this.highlightedField = null;
  }

  // Navega para um campo específico na tree
  navigateToField(
    targetPath: string, 
    _paths: JsonPath[],
    currentExpanded: Set<string>,
    onExpandChange: (expanded: Set<string>) => void,
    onFieldSelect: (path: string) => void,
    onSearchClear: () => void
  ): void {
    // 1. Limpa a busca para mostrar a tree completa
    onSearchClear();
    
    // 2. Expande todos os caminhos necessários
    const newExpanded = this.expandPathToField(targetPath, currentExpanded);
    onExpandChange(newExpanded);
    
    // 3. Seleciona o campo
    onFieldSelect(targetPath);
    
    // 4. Destaca o campo temporariamente
    this.setHighlightedField(targetPath);
    
    // 5. Scroll suave até o elemento (será implementado no componente)
    setTimeout(() => {
      const element = document.querySelector(`[data-path="${targetPath}"]`);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center',
          inline: 'nearest'
        });
      }
    }, 100); // Pequeno delay para garantir que a tree foi re-renderizada
  }
}

// Instância singleton para uso global
export const treeNavigation = new TreeNavigation();