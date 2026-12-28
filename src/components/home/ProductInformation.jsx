const ProductInformation = ({ product }) => {
  return (
    <div className="mt-7 border-t border-gray-200 pt-5 space-y-5">
      <h3 className="text-sm font-semibold text-gray-900">
        Product Information
      </h3>

      {product.description && (
  <p className="text-sm text-gray-600 leading-7">
    {product.description}
  </p>
)}

      {product.features?.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-gray-800 mb-2">
            Product Features
          </h4>
          <ul className="space-y-2 text-sm text-gray-600">
            {product.features.map((feature, index) => (
              <li key={index} className="flex gap-2">
                <span className="text-[#013F8C]">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      {(product.fabric || product.origin) && (
        <div className="space-y-2 text-sm text-gray-600">
          {product.fabric && <p>{product.fabric}</p>}
          {product.origin && <p>{product.origin}</p>}
        </div>
      )}
    </div>
  );
};

export default ProductInformation;
