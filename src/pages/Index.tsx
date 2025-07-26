
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Clock, Star, ChefHat, Heart, Coffee } from "lucide-react";

const Index = () => {
  const featuredDishes = [
    {
      name: "Truffle Mac & Cheese",
      description: "Hand-knitted pasta with aged gruyere, black truffle, and crispy pancetta",
      price: "$28",
      image: "🧀",
      category: "Comfort Elevated"
    },
    {
      name: "Slow-Braised Short Rib",
      description: "48-hour braised beef with roasted root vegetables and red wine reduction",
      price: "$42",
      image: "🥩",
      category: "Main Course"
    },
    {
      name: "Artisanal Sourdough Bowl",
      description: "House-made sourdough filled with seasonal soup and fresh herbs",
      price: "$18",
      image: "🍞",
      category: "Soups & Breads"
    },
    {
      name: "Lavender Honey Crème Brûlée",
      description: "Silky custard with caramelized sugar and edible flowers",
      price: "$14",
      image: "🍮",
      category: "Dessert"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-orange-400 to-amber-600 p-3 rounded-full">
                <ChefHat className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                  KNITTED GOURMET
                </h1>
                <p className="text-sm text-muted-foreground">Artisanal Comfort Cuisine</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#menu" className="text-gray-700 hover:text-orange-600 transition-colors">Menu</a>
              <a href="#about" className="text-gray-700 hover:text-orange-600 transition-colors">About</a>
              <a href="#contact" className="text-gray-700 hover:text-orange-600 transition-colors">Contact</a>
              <Button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600">
                Reserve Table
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
              Where Comfort Meets Craft
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
              Experience the art of comfort cuisine, where every dish is lovingly crafted 
              with premium ingredients and served with warmth that feels like home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 px-8 py-6 text-lg">
                View Our Menu
              </Button>
              <Button size="lg" variant="outline" className="border-orange-300 text-orange-600 hover:bg-orange-50 px-8 py-6 text-lg">
                Book Experience
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section id="menu" className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gradient-to-r from-orange-500 to-amber-500">
              Signature Creations
            </Badge>
            <h3 className="text-4xl font-bold mb-4 text-gray-800">Our Featured Dishes</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Each dish tells a story of tradition, innovation, and the finest ingredients
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDishes.map((dish, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-orange-100">
                <CardHeader className="text-center pb-4">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {dish.image}
                  </div>
                  <Badge variant="secondary" className="w-fit mx-auto mb-2 bg-orange-100 text-orange-700">
                    {dish.category}
                  </Badge>
                  <CardTitle className="text-xl group-hover:text-orange-600 transition-colors">
                    {dish.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="mb-4 text-gray-600">
                    {dish.description}
                  </CardDescription>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-orange-600">{dish.price}</span>
                    <Button size="sm" className="bg-gradient-to-r from-orange-400 to-amber-400 hover:from-orange-500 hover:to-amber-500">
                      Order
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-gradient-to-r from-orange-500 to-amber-500">
                Our Story
              </Badge>
              <h3 className="text-4xl font-bold mb-6 text-gray-800">
                Crafting Memories, One Dish at a Time
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At Knitted Gourmet, we believe that the best meals are like warm embraces - 
                comforting, memorable, and made with love. Our chef-artisans combine 
                time-honored techniques with innovative flair to create dishes that 
                nourish both body and soul.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <Heart className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-800">15+</div>
                  <div className="text-sm text-gray-600">Years of Passion</div>
                </div>
                <div className="text-center p-4 bg-amber-50 rounded-lg">
                  <Star className="h-8 w-8 text-amber-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-800">4.9</div>
                  <div className="text-sm text-gray-600">Average Rating</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-200 to-amber-200 rounded-3xl p-8 text-center">
                <Coffee className="h-24 w-24 text-orange-600 mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-gray-800 mb-4">Visit Our Kitchen</h4>
                <p className="text-gray-600">
                  Experience the magic behind our creations with our open kitchen concept
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 bg-gradient-to-br from-orange-100 to-amber-100">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gradient-to-r from-orange-500 to-amber-500">
              Visit Us
            </Badge>
            <h3 className="text-4xl font-bold mb-4 text-gray-800">Find Your Table</h3>
            <p className="text-lg text-gray-600">
              We can't wait to welcome you to the Knitted Gourmet family
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6 bg-white/70">
              <MapPin className="h-12 w-12 text-orange-500 mx-auto mb-4" />
              <CardTitle className="mb-2">Location</CardTitle>
              <CardDescription>
                123 Artisan Avenue<br />
                Craftsman District<br />
                New York, NY 10001
              </CardDescription>
            </Card>
            
            <Card className="text-center p-6 bg-white/70">
              <Phone className="h-12 w-12 text-amber-500 mx-auto mb-4" />
              <CardTitle className="mb-2">Reservations</CardTitle>
              <CardDescription>
                (555) 123-KNIT<br />
                reservations@knittedgourmet.com<br />
                Book online 24/7
              </CardDescription>
            </Card>
            
            <Card className="text-center p-6 bg-white/70">
              <Clock className="h-12 w-12 text-orange-500 mx-auto mb-4" />
              <CardTitle className="mb-2">Hours</CardTitle>
              <CardDescription>
                Mon-Thu: 5:00 PM - 10:00 PM<br />
                Fri-Sat: 5:00 PM - 11:00 PM<br />
                Sun: 4:00 PM - 9:00 PM
              </CardDescription>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="bg-gradient-to-br from-orange-400 to-amber-600 p-2 rounded-full">
              <ChefHat className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold">KNITTED GOURMET</span>
          </div>
          <p className="text-gray-400 mb-4">
            Where every meal is crafted with love and served with warmth
          </p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Facebook</a>
            <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
