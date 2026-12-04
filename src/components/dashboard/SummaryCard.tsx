
interface SummaryCardProps {
    title: string;
    value: number;
    description: string;
  }
  
  function SummaryCard({
    title,
    value,
    description,
  }: SummaryCardProps) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm border">
  
        <h3 className="text-gray-500 text-sm font-medium">
          {title}
        </h3>
  
        <p className="text-3xl font-bold mt-3">
          {value}
        </p>
  
        <p className="text-sm text-gray-400 mt-2">
          {description}
        </p>
  
      </div>
    );
  }
  
  export default SummaryCard;
  