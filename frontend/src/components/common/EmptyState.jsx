import { Package } from 'lucide-react';

export default function EmptyState({ 
  title = "No items found", 
  description = "Try adjusting your search or filter to find what you're looking for.",
  icon: Icon = Package 
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="rounded-full bg-muted p-6 mb-4">
        <Icon className="h-12 w-12 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-md">{description}</p>
    </div>
  );
}