import { StatusBadge } from "@lapsi/ui/blocks/chunks/status-badge";
import {
  AlertCircle,
  Award,
  CheckCircle,
  Clock,
  Edit3,
  Eye,
  Globe,
  Heart,
  Mail,
  MapPin,
  MoreVertical,
  Package,
  Phone,
  Share2,
  Shield,
  ShoppingCart,
  Star,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";
import { useState } from "react";

const ProductDetailsPage = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");

  // Sample product data
  const product = {
    id: "PRD-2024-001",
    name: "Premium Wireless Headphones Pro Max",
    brand: "AudioTech",
    price: 299.99,
    originalPrice: 399.99,
    discount: 25,
    rating: 4.8,
    reviewCount: 2847,
    inStock: true,
    stockCount: 47,
    category: "Electronics > Audio > Headphones",
    sku: "ATH-PWH-001",
    weight: "350g",
    dimensions: "19 x 17 x 8 cm",
    warranty: "2 years",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop",
    ],
    tags: ["Premium", "Wireless", "Noise-Cancelling", "Hi-Fi"],
    features: [
      "Active Noise Cancellation",
      "40-hour battery life",
      "Premium leather comfort",
      "Hi-Res Audio support",
      "Quick charge technology",
    ],
    description:
      "Experience audio like never before with our Premium Wireless Headphones Pro Max. Engineered for audiophiles and professionals, these headphones deliver exceptional sound quality with industry-leading noise cancellation technology.",
    specifications: {
      "Driver Size": "40mm",
      "Frequency Response": "20Hz - 40kHz",
      Impedance: "32Ω",
      Sensitivity: "100dB/mW",
      "Battery Life": "40 hours",
      "Charging Time": "2 hours",
      "Bluetooth Version": "5.3",
      Codecs: "SBC, AAC, LDAC, aptX HD",
    },
  };

  // Sample vendor data
  const vendor = {
    id: "VND-2024-015",
    name: "AudioTech Solutions Ltd.",
    type: "Manufacturer",
    established: "2015",
    rating: 4.9,
    totalProducts: 156,
    totalOrders: 12847,
    location: "San Francisco, CA",
    phone: "+1 (555) 123-4567",
    email: "contact@audiotech.com",
    website: "www.audiotech.com",
    verified: true,
    certifications: ["ISO 9001", "CE Certified", "FCC Approved"],
    responseTime: "< 2 hours",
    fulfillmentRate: 99.2,
    returnRate: 1.8,
  };

  // Sample metadata
  const metadata = {
    status: "Active",
    visibility: "Public",
    lastUpdated: "2024-07-20T10:30:00Z",
    createdBy: "John Smith",
    views: 15234,
    conversions: 8.3,
    lastModified: "Sarah Johnson",
    seoScore: 94,
    performanceScore: "Excellent",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Actions */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-lg font-semibold text-gray-900">
                Product Details
              </h1>
              <StatusBadge status={metadata.status} />
              <StatusBadge status={metadata.visibility} />
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex items-center text-sm text-gray-500">
                <Eye className="w-4 h-4 mr-1" />
                {metadata.views.toLocaleString()} views
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <Edit3 className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Metadata Panel */}
      <div className="bg-blue-50 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-sm">
            <div>
              <span className="text-blue-600 font-medium">Last Updated:</span>
              <p className="text-blue-800">
                {new Date(metadata.lastUpdated).toLocaleDateString()}
              </p>
            </div>
            <div>
              <span className="text-blue-600 font-medium">Created By:</span>
              <p className="text-blue-800">{metadata.createdBy}</p>
            </div>
            <div>
              <span className="text-blue-600 font-medium">
                Conversion Rate:
              </span>
              <p className="text-blue-800">{metadata.conversions}%</p>
            </div>
            <div>
              <span className="text-blue-600 font-medium">SEO Score:</span>
              <p className="text-blue-800 flex items-center">
                {metadata.seoScore}/100
                <CheckCircle className="w-4 h-4 ml-1 text-green-600" />
              </p>
            </div>
            <div>
              <span className="text-blue-600 font-medium">Performance:</span>
              <p className="text-blue-800">{metadata.performanceScore}</p>
            </div>
            <div>
              <span className="text-blue-600 font-medium">Last Modified:</span>
              <p className="text-blue-800">{metadata.lastModified}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-xl border border-gray-200 overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg border-2 overflow-hidden ${
                    selectedImage === index
                      ? "border-blue-500"
                      : "border-gray-200"
                  }`}
                >
                  <img
                    src={image}
                    alt={`View ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-sm text-gray-500">
                  {product.category}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {product.name}
              </h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? "text-yellow-400 fill-current"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-lg font-semibold text-gray-900">
                    {product.rating}
                  </span>
                </div>
                <span className="text-gray-500">
                  ({product.reviewCount.toLocaleString()} reviews)
                </span>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-3xl font-bold text-gray-900">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-500 line-through">
                      ${product.originalPrice}
                    </span>
                    <span className="bg-red-100 text-red-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                      {product.discount}% OFF
                    </span>
                  </>
                )}
              </div>
              <div className="flex items-center space-x-2">
                {product.inStock ? (
                  <div className="flex items-center text-green-600">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium">
                      In Stock ({product.stockCount} available)
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center text-red-600">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium">Out of Stock</span>
                  </div>
                )}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex space-x-3">
              <button className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </button>
              <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Heart className="w-5 h-5" />
              </button>
              <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Key Features */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center">
                <Truck className="w-5 h-5 mr-2" />
                Free Shipping
              </div>
              <div className="flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                {product.warranty} Warranty
              </div>
              <div className="flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Quality Assured
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {["overview", "specifications", "vendor", "reviews"].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                      activeTab === tab
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </nav>
          </div>

          <div className="mt-8">
            {activeTab === "overview" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Product Description
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {product.description}
                  </p>

                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    What's in the Box
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Premium Wireless Headphones</li>
                    <li>USB-C Charging Cable</li>
                    <li>3.5mm Audio Cable</li>
                    <li>Premium Carrying Case</li>
                    <li>Quick Start Guide</li>
                  </ul>
                </div>
                <div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">
                      Product Details
                    </h4>
                    <dl className="space-y-3">
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          SKU
                        </dt>
                        <dd className="text-sm text-gray-900">{product.sku}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Weight
                        </dt>
                        <dd className="text-sm text-gray-900">
                          {product.weight}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Dimensions
                        </dt>
                        <dd className="text-sm text-gray-900">
                          {product.dimensions}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Warranty
                        </dt>
                        <dd className="text-sm text-gray-900">
                          {product.warranty}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="bg-white border border-gray-200 rounded-lg">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">
                    Technical Specifications
                  </h3>
                  <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(product.specifications).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="border-b border-gray-100 pb-4"
                        >
                          <dt className="text-sm font-medium text-gray-500 mb-1">
                            {key}
                          </dt>
                          <dd className="text-lg text-gray-900">{value}</dd>
                        </div>
                      )
                    )}
                  </dl>
                </div>
              </div>
            )}

            {activeTab === "vendor" && (
              <div className="bg-white border border-gray-200 rounded-lg">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {vendor.name}
                      </h3>
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(vendor.rating)
                                  ? "text-yellow-400 fill-current"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                          <span className="ml-2 text-sm font-semibold text-gray-900">
                            {vendor.rating}
                          </span>
                        </div>
                        {vendor.verified && (
                          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full flex items-center">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Verified Vendor
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center mb-2">
                        <Package className="w-5 h-5 text-blue-600 mr-2" />
                        <span className="font-medium text-gray-900">
                          Products
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">
                        {vendor.totalProducts}
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center mb-2">
                        <TrendingUp className="w-5 h-5 text-green-600 mr-2" />
                        <span className="font-medium text-gray-900">
                          Total Orders
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">
                        {vendor.totalOrders.toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center mb-2">
                        <Clock className="w-5 h-5 text-orange-600 mr-2" />
                        <span className="font-medium text-gray-900">
                          Response Time
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">
                        {vendor.responseTime}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">
                        Contact Information
                      </h4>
                      <dl className="space-y-3">
                        <div className="flex items-center">
                          <MapPin className="w-5 h-5 text-gray-400 mr-3" />
                          <span className="text-gray-700">
                            {vendor.location}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <Phone className="w-5 h-5 text-gray-400 mr-3" />
                          <span className="text-gray-700">{vendor.phone}</span>
                        </div>
                        <div className="flex items-center">
                          <Mail className="w-5 h-5 text-gray-400 mr-3" />
                          <span className="text-gray-700">{vendor.email}</span>
                        </div>
                        <div className="flex items-center">
                          <Globe className="w-5 h-5 text-gray-400 mr-3" />
                          <span className="text-gray-700">
                            {vendor.website}
                          </span>
                        </div>
                      </dl>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">
                        Performance Metrics
                      </h4>
                      <dl className="space-y-3">
                        <div>
                          <dt className="text-sm font-medium text-gray-500">
                            Fulfillment Rate
                          </dt>
                          <dd className="text-lg text-gray-900">
                            {vendor.fulfillmentRate}%
                          </dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">
                            Return Rate
                          </dt>
                          <dd className="text-lg text-gray-900">
                            {vendor.returnRate}%
                          </dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">
                            Established
                          </dt>
                          <dd className="text-lg text-gray-900">
                            {vendor.established}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-6">
                        <h5 className="text-sm font-medium text-gray-500 mb-2">
                          Certifications
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {vendor.certifications.map((cert, index) => (
                            <span
                              key={index}
                              className="bg-green-100 text-green-800 text-xs px-2.5 py-0.5 rounded-full"
                            >
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Customer Reviews
                </h3>
                <div className="text-center py-12 text-gray-500">
                  <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>
                    Reviews section would be implemented here with actual review
                    data.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
