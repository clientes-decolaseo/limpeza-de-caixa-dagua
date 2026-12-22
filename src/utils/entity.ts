// Identidade única da empresa nos dados estruturados.
// Todas as páginas referenciam a mesma entidade por @id; os dados completos
// (telefones, área atendida, catálogo) vivem só no LocalBusinessSchema.
export const ORGANIZATION_ID = 'https://limpezadecaixasdagua.eco.br/#organization';
export const WEBSITE_ID = 'https://limpezadecaixasdagua.eco.br/#website';

// Zonas da capital paulista declaradas em regions.json: não são cidades,
// então entram no schema como áreas administrativas de São Paulo.
const SAO_PAULO_ZONES = new Set(['Zona Norte', 'Zona Sul', 'Zona Leste', 'Zona Oeste']);

export function buildAreaServed(names: string[]) {
	return [...new Set(names)].map((name) =>
		SAO_PAULO_ZONES.has(name)
			? {
					'@type': 'AdministrativeArea',
					name: `${name} de São Paulo`,
					containedInPlace: { '@type': 'City', name: 'São Paulo' },
				}
			: { '@type': 'City', name },
	);
}
