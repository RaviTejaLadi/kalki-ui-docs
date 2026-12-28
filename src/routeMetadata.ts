import { categorizedRoutesComponents } from './components/Layout/ComponentsLayout/categorizedRoutesComponents';
import { pages } from './seo';

export const routeMetadata = new Map<string, { title: string; description: string }>(Object.entries(pages));
for (const { category, path, components } of categorizedRoutesComponents) {
  if (path)
    routeMetadata.set(path, {
      title: category,
      description: `Explore Kalki UI ${category.toLowerCase()} with React examples and usage documentation.`,
    });
  for (const component of components) {
    routeMetadata.set(component.path, {
      title: component.label,
      description: component.description || `Learn how to use the Kalki UI ${component.label} component in React.`,
    });
  }
}
