export interface BrainContext {
  scanner?: string;
  component?: string;
  errorCode?: string;
  document?: string;
  maintenance?: boolean;
  lastTopic?: string;
}

let context: BrainContext = {};

/**
 * Retourne tout le contexte actuel
 */
export function getContext(): BrainContext {
  return context;
}

/**
 * Met à jour une ou plusieurs informations
 */
export function updateContext(
  data: Partial<BrainContext>
): void {
  context = {
    ...context,
    ...data,
  };
}

/**
 * Remplace complètement le contexte
 */
export function setContext(
  newContext: BrainContext
): void {
  context = newContext;
}

/**
 * Réinitialise le contexte
 */
export function clearContext(): void {
  context = {};
}

/**
 * Retourne une valeur précise
 */
export function getValue<K extends keyof BrainContext>(
  key: K
): BrainContext[K] {
  return context[key];
}

/**
 * Vérifie si un scanner est mémorisé
 */
export function hasScanner(): boolean {
  return context.scanner !== undefined;
}

/**
 * Vérifie si un composant est mémorisé
 */
export function hasComponent(): boolean {
  return context.component !== undefined;
}

/**
 * Vérifie si un code d'erreur est mémorisé
 */
export function hasError(): boolean {
  return context.errorCode !== undefined;
}

/**
 * Scanner courant
 */
export function setScanner(
  scanner: string
): void {
  context.scanner = scanner;
}

/**
 * Composant courant
 */
export function setComponent(
  component: string
): void {
  context.component = component;
}

/**
 * Code d'erreur courant
 */
export function setError(
  errorCode: string
): void {
  context.errorCode = errorCode;
}

/**
 * Dernier sujet abordé
 */
export function setTopic(
  topic: string
): void {
  context.lastTopic = topic;
}

/**
 * Affichage console (debug)
 */
export function printContext(): void {
  console.log("===== Brain Context =====");
  console.log(context);
}