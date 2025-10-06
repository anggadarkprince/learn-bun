export function greeting(name: string|null = null): string {
    return `Hello ${name ? name : 'there'}`;
}
