"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import {
  MapPin, Plus, Trash2, Edit2, Save, X, Loader2,
  Building2, Home, MapPinned, Navigation, Phone, User,
  Globe, Check, AlertCircle, Search, LocateFixed,
  ChevronRight, Package, CreditCard, Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import AccountLayout from "@/components/account/AccountLayout";

interface Address {
  id: string;
  name: string;
  phone: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default: boolean;
  is_billing?: boolean;
  is_shipping?: boolean;
  latitude?: number;
  longitude?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

interface LocationPermission {
  granted: boolean;
  loading: boolean;
  error?: string;
}

interface MapLocation {
  lat: number;
  lng: number;
  address: string;
}

const PROVINCES = [
  "Aceh", "Sumatera Utara", "Sumatera Barat", "Riau", "Kepulauan Riau",
  "Jambi", "Sumatera Selatan", "Bangka Belitung", "Bengkulu", "Lampung",
  "DKI Jakarta", "Jawa Barat", "Jawa Tengah", "DI Yogyakarta", "Jawa Timur",
  "Banten", "Bali", "Nusa Tenggara Barat", "Nusa Tenggara Timur",
  "Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Selatan",
  "Kalimantan Timur", "Kalimantan Utara",
  "Sulawesi Utara", "Sulawesi Tengah", "Sulawesi Selatan", "Sulawesi Tenggara",
  "Gorontalo", "Sulawesi Barat", "Maluku", "Maluku Utara",
  "Papua", "Papua Barat", "Papua Selatan", "Papua Tengah",
  "Papua Pegunungan", "Papua Barat Daya"
];

const COUNTRIES = ["Indonesia", "Singapore", "Malaysia", "Brunei", "Timor-Leste"];

const ADDRESS_TYPES = [
  { id: "home", label: "Home", icon: Home },
  { id: "office", label: "Office", icon: Building2 },
  { id: "other", label: "Other", icon: MapPin },
] as const;

export default function AddressesClient() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [locationPermission, setLocationPermission] = useState<LocationPermission>({
    granted: false,
    loading: false,
  });
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);
  const [addressType, setAddressType] = useState<"home" | "office" | "other">("home");
  const [searchQuery, setSearchQuery] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    postal_code: "",
    country: "Indonesia",
    is_default: false,
    is_billing: true,
    is_shipping: true,
    notes: "",
  });

  useEffect(() => {
    loadAddresses();
    checkLocationPermission();
  }, []);

  const loadAddresses = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const mockAddresses: Address[] = [
        {
          id: "1",
          name: "John Doe",
          phone: "+62 812-3456-7890",
          address_line1: "Jl. Melati No. 10",
          address_line2: "RT 005/RW 002",
          city: "Jakarta Pusat",
          state: "DKI Jakarta",
          postal_code: "10110",
          country: "Indonesia",
          is_default: true,
          is_billing: true,
          is_shipping: true,
          latitude: -6.2088,
          longitude: 106.8456,
          notes: "Rumah cat putih, pagar hitam",
          created_at: "2026-01-15T10:00:00Z",
          updated_at: "2026-01-15T10:00:00Z",
        },
      ];
      
      setAddresses(mockAddresses);
    } catch (error) {
      console.error("Failed to load addresses:", error);
      toast.error("Failed to load addresses");
    } finally {
      setLoading(false);
    }
  };

  const checkLocationPermission = async () => {
    if (!navigator.geolocation) {
      setLocationPermission({
        granted: false,
        loading: false,
        error: "Geolocation is not supported by this browser",
      });
      return;
    }

    setLocationPermission(prev => ({ ...prev, loading: true }));
    
    try {
      const permission = await navigator.permissions.query({ name: "geolocation" });
      setLocationPermission({
        granted: permission.state === "granted",
        loading: false,
      });
    } catch (error) {
      setLocationPermission({
        granted: false,
        loading: false,
        error: "Unable to check location permission",
      });
    }
  };

  const requestLocationPermission = useCallback(() => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by this browser");
      return;
    }

    setLocationPermission(prev => ({ ...prev, loading: true }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setSelectedLocation({
          lat: latitude,
          lng: longitude,
          address: "",
        });
        setLocationPermission({
          granted: true,
          loading: false,
        });
        toast.success("Location access granted");
        
      },
      (error) => {
        setLocationPermission({
          granted: false,
          loading: false,
          error: error.message,
        });
        toast.error("Unable to get your location");
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }, []);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      phone: "",
      address_line1: "",
      address_line2: "",
      city: "",
      state: "",
      postal_code: "",
      country: "Indonesia",
      is_default: false,
      is_billing: true,
      is_shipping: true,
      notes: "",
    });
    setEditingId(null);
    setShowForm(false);
    setSelectedLocation(null);
    setAddressType("home");
  };

  const handleAddNew = () => {
    resetForm();
    setShowForm(true);
  };

  const handleEdit = (address: Address) => {
    setFormData({
      name: address.name,
      phone: address.phone,
      address_line1: address.address_line1,
      address_line2: address.address_line2 || "",
      city: address.city,
      state: address.state,
      postal_code: address.postal_code,
      country: address.country,
      is_default: address.is_default,
      is_billing: address.is_billing ?? true,
      is_shipping: address.is_shipping ?? true,
      notes: address.notes || "",
    });
    setEditingId(address.id);
    setShowForm(true);
    
    if (address.latitude && address.longitude) {
      setSelectedLocation({
        lat: address.latitude,
        lng: address.longitude,
        address: address.address_line1,
      });
    }
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!formData.phone.trim()) {
      toast.error("Phone number is required");
      return;
    }
    if (!formData.address_line1.trim()) {
      toast.error("Address is required");
      return;
    }
    if (!formData.city.trim()) {
      toast.error("City is required");
      return;
    }
    if (!formData.state.trim()) {
      toast.error("Province is required");
      return;
    }
    if (!formData.postal_code.trim()) {
      toast.error("Postal code is required");
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newAddress: Address = {
        id: editingId || Date.now().toString(),
        ...formData,
        latitude: selectedLocation?.lat,
        longitude: selectedLocation?.lng,
        created_at: editingId 
          ? addresses.find(a => a.id === editingId)?.created_at || new Date().toISOString()
          : new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      if (editingId) {
        setAddresses(prev => prev.map(addr => 
          addr.id === editingId ? newAddress : addr
        ));
        toast.success("Address updated successfully");
      } else {
        setAddresses(prev => [...prev, newAddress]);
        toast.success("Address added successfully");
      }

      resetForm();
    } catch (error) {
      console.error("Failed to save address:", error);
      toast.error("Failed to save address");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    const address = addresses.find(a => a.id === id);
    if (!address) return;

    if (address.is_default) {
      toast.error("Cannot delete default address");
      return;
    }

    if (!confirm(`Delete address "${address.name}"? This action cannot be undone.`)) {
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setAddresses(prev => prev.filter(addr => addr.id !== id));
      toast.success("Address deleted successfully");
    } catch (error) {
      console.error("Failed to delete address:", error);
      toast.error("Failed to delete address");
    } finally {
      setLoading(false);
    }
  };

  const handleSetDefault = async (id: string) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setAddresses(prev => prev.map(addr => ({
        ...addr,
        is_default: addr.id === id,
      })));
      toast.success("Default address updated");
    } catch (error) {
      console.error("Failed to set default address:", error);
      toast.error("Failed to set default address");
    } finally {
      setLoading(false);
    }
  };

  const useCurrentLocation = async () => {
    if (!locationPermission.granted) {
      requestLocationPermission();
      return;
    }

    requestLocationPermission();
  };

  const filteredAddresses = addresses.filter(addr => 
    addr.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    addr.address_line1.toLowerCase().includes(searchQuery.toLowerCase()) ||
    addr.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const defaultAddress = addresses.find(a => a.is_default);
  const otherAddresses = filteredAddresses.filter(a => !a.is_default);

  return (
    <AccountLayout 
      title="Addresses" 
      description="Manage your delivery and billing addresses"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30">
                <MapPin className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{addresses.length}</p>
                <p className="text-sm text-zinc-500">Total Addresses</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-600/20 border border-green-500/30">
                <Package className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">
                  {addresses.filter(a => a.is_shipping).length}
                </p>
                <p className="text-sm text-zinc-500">Shipping Addresses</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30">
                <CreditCard className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">
                  {addresses.filter(a => a.is_billing).length}
                </p>
                <p className="text-sm text-zinc-500">Billing Addresses</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mb-6">
        <Button 
          onClick={handleAddNew}
          className="bg-[#00d4aa] hover:bg-[#00b894] text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Address
        </Button>
      </div>

      {showForm && (
        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl mb-6 animate-in fade-in slide-in-from-top-4 duration-300">
          <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold text-zinc-100">
                  {editingId ? "Edit" : "Add"} Address
                </CardTitle>
                <CardDescription className="text-zinc-400">
                  Fill in the address details below
                </CardDescription>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={resetForm}
                className="text-zinc-400 hover:text-zinc-200"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              <div>
                <Label className="text-zinc-300 text-xs mb-3 block">Address Type</Label>
                <div className="flex gap-3">
                  {ADDRESS_TYPES.map((type) => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.id}
                        onClick={() => setAddressType(type.id as any)}
                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all ${
                          addressType === type.id
                            ? "border-[#00d4aa] bg-[#00d4aa]/10 text-[#00d4aa]"
                            : "border-zinc-800 bg-zinc-950/50 text-zinc-400 hover:border-zinc-700"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{type.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <Separator className="bg-zinc-800/50" />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                  <User className="w-4 h-4 text-[#00d4aa]" />
                  Contact Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">Full Name *</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="John Doe"
                      className="bg-zinc-950/50 border-zinc-800 focus:border-[#00d4aa]/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">Phone Number *</Label>
                    <Input
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="+62 812-3456-7890"
                      className="bg-zinc-950/50 border-zinc-800 focus:border-[#00d4aa]/50"
                    />
                  </div>
                </div>
              </div>

              <Separator className="bg-zinc-800/50" />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#00d4aa]" />
                  Address Details
                </h3>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-zinc-300 text-xs">Street Address *</Label>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={useCurrentLocation}
                      disabled={locationPermission.loading}
                      className="text-[#00d4aa] hover:text-[#00b894] h-auto py-1 px-2 text-xs"
                    >
                      {locationPermission.loading ? (
                        <Loader2 className="w-3 h-3 animate-spin mr-1" />
                      ) : (
                        <LocateFixed className="w-3 h-3 mr-1" />
                      )}
                      Use Current Location
                    </Button>
                  </div>
                  <Input
                    value={formData.address_line1}
                    onChange={(e) => handleInputChange("address_line1", e.target.value)}
                    placeholder="Jl. Melati No. 10"
                    className="bg-zinc-950/50 border-zinc-800 focus:border-[#00d4aa]/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-zinc-300 text-xs">Address Line 2 (Optional)</Label>
                  <Input
                    value={formData.address_line2}
                    onChange={(e) => handleInputChange("address_line2", e.target.value)}
                    placeholder="RT 005/RW 002, Apartment Name, etc."
                    className="bg-zinc-950/50 border-zinc-800 focus:border-[#00d4aa]/50"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">City *</Label>
                    <Input
                      value={formData.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      placeholder="Jakarta Pusat"
                      className="bg-zinc-950/50 border-zinc-800 focus:border-[#00d4aa]/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">Province *</Label>
                    <select
                      value={formData.state}
                      onChange={(e) => handleInputChange("state", e.target.value)}
                      className="w-full px-3 py-2 rounded-md bg-zinc-950/50 border border-zinc-800 text-sm text-zinc-300 focus:outline-none focus:ring-1 focus:ring-[#00d4aa]/50"
                    >
                      <option value="">Select Province</option>
                      {PROVINCES.map((province) => (
                        <option key={province} value={province}>
                          {province}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">Postal Code *</Label>
                    <Input
                      value={formData.postal_code}
                      onChange={(e) => handleInputChange("postal_code", e.target.value)}
                      placeholder="10110"
                      className="bg-zinc-950/50 border-zinc-800 focus:border-[#00d4aa]/50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-zinc-300 text-xs">Country *</Label>
                  <select
                    value={formData.country}
                    onChange={(e) => handleInputChange("country", e.target.value)}
                    className="w-full px-3 py-2 rounded-md bg-zinc-950/50 border border-zinc-800 text-sm text-zinc-300 focus:outline-none focus:ring-1 focus:ring-[#00d4aa]/50"
                  >
                    {COUNTRIES.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <Separator className="bg-zinc-800/50" />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                  <SettingsIcon className="w-4 h-4 text-[#00d4aa]" />
                  Address Settings
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-zinc-800/50">
                        <Check className="w-4 h-4 text-[#00d4aa]" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-zinc-200">Set as Default Address</p>
                        <p className="text-xs text-zinc-500">This address will be used by default</p>
                      </div>
                    </div>
                    <Switch
                      checked={formData.is_default}
                      onCheckedChange={(checked) => handleInputChange("is_default", checked)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-zinc-800/50">
                          <Package className="w-4 h-4 text-green-400" />
                        </div>
                        <div>
                          <p className="font-medium text-sm text-zinc-200">Shipping Address</p>
                        </div>
                      </div>
                      <Switch
                        checked={formData.is_shipping}
                        onCheckedChange={(checked) => handleInputChange("is_shipping", checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-zinc-800/50">
                          <CreditCard className="w-4 h-4 text-purple-400" />
                        </div>
                        <div>
                          <p className="font-medium text-sm text-zinc-200">Billing Address</p>
                        </div>
                      </div>
                      <Switch
                        checked={formData.is_billing}
                        onCheckedChange={(checked) => handleInputChange("is_billing", checked)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="bg-zinc-800/50" />

              <div className="space-y-2">
                <Label className="text-zinc-300 text-xs">Delivery Notes (Optional)</Label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => handleInputChange("notes", e.target.value)}
                  rows={3}
                  placeholder="Gate code, delivery instructions, landmark, etc."
                  className="w-full px-3 py-2 rounded-md bg-zinc-950/50 border border-zinc-800 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#00d4aa]/50"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleSave}
                  disabled={loading}
                  className="flex-1 bg-[#00d4aa] hover:bg-[#00b894] text-white"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  {editingId ? "Update" : "Save"} Address
                </Button>
                <Button
                  variant="outline"
                  onClick={resetForm}
                  className="border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {defaultAddress && !showForm && (
        <Card className="bg-gradient-to-br from-[#00d4aa]/10 to-[#00b894]/10 border-[#00d4aa]/30 backdrop-blur-xl mb-6">
          <CardHeader className="border-b border-[#00d4aa]/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPinned className="w-5 h-5 text-[#00d4aa]" />
                <CardTitle className="text-lg font-semibold text-zinc-100">
                  Default Address
                </CardTitle>
              </div>
              <Badge className="bg-[#00d4aa] text-white">
                <Check className="w-3 h-3 mr-1" />
                Default
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <Avatar className="w-12 h-12 border-2 border-[#00d4aa]/30">
                  <AvatarFallback className="bg-[#00d4aa]/20 text-[#00d4aa]">
                    {defaultAddress.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-zinc-100 mb-1">{defaultAddress.name}</h3>
                  <p className="text-sm text-zinc-400 mb-1">{defaultAddress.phone}</p>
                  <p className="text-sm text-zinc-300 mb-1">{defaultAddress.address_line1}</p>
                  {defaultAddress.address_line2 && (
                    <p className="text-sm text-zinc-400 mb-1">{defaultAddress.address_line2}</p>
                  )}
                  <p className="text-sm text-zinc-300">
                    {defaultAddress.city}, {defaultAddress.state} {defaultAddress.postal_code}
                  </p>
                  <p className="text-sm text-zinc-400">{defaultAddress.country}</p>
                  {defaultAddress.notes && (
                    <p className="text-xs text-zinc-500 mt-2 italic">Note: {defaultAddress.notes}</p>
                  )}
                  <div className="flex gap-2 mt-3">
                    {defaultAddress.is_shipping && (
                      <Badge variant="outline" className="border-green-500/30 text-green-400 text-xs">
                        <Package className="w-3 h-3 mr-1" />
                        Shipping
                      </Badge>
                    )}
                    {defaultAddress.is_billing && (
                      <Badge variant="outline" className="border-purple-500/30 text-purple-400 text-xs">
                        <CreditCard className="w-3 h-3 mr-1" />
                        Billing
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEdit(defaultAddress)}
                  className="text-zinc-400 hover:text-zinc-200"
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {!showForm && otherAddresses.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-zinc-100">Other Addresses</h3>
            <Badge variant="outline" className="border-zinc-700 text-zinc-400">
              {otherAddresses.length} addresses
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {otherAddresses.map((address) => (
              <Card 
                key={address.id} 
                className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl hover:border-zinc-700 transition-all"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-10 h-10 border border-zinc-800">
                        <AvatarFallback className="bg-zinc-800 text-zinc-300">
                          {address.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-zinc-200">{address.name}</h3>
                          {address.is_default && (
                            <Badge className="bg-[#00d4aa]/10 text-[#00d4aa] text-xs">
                              Default
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-zinc-400 mb-1">{address.phone}</p>
                        <p className="text-sm text-zinc-300 mb-1">{address.address_line1}</p>
                        {address.address_line2 && (
                          <p className="text-sm text-zinc-400 mb-1">{address.address_line2}</p>
                        )}
                        <p className="text-sm text-zinc-300">
                          {address.city}, {address.state} {address.postal_code}
                        </p>
                        <p className="text-sm text-zinc-400">{address.country}</p>
                        {address.notes && (
                          <p className="text-xs text-zinc-500 mt-2 italic">Note: {address.notes}</p>
                        )}
                        <div className="flex gap-2 mt-3">
                          {address.is_shipping && (
                            <Badge variant="outline" className="border-green-500/30 text-green-400 text-[10px]">
                              <Package className="w-3 h-3 mr-1" />
                              Shipping
                            </Badge>
                          )}
                          {address.is_billing && (
                            <Badge variant="outline" className="border-purple-500/30 text-purple-400 text-[10px]">
                              <CreditCard className="w-3 h-3 mr-1" />
                              Billing
                            </Badge>
                          )}
                          {address.latitude && address.longitude && (
                            <Badge variant="outline" className="border-blue-500/30 text-blue-400 text-[10px]">
                              <Navigation className="w-3 h-3 mr-1" />
                              Mapped
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      {!address.is_default && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSetDefault(address.id)}
                          disabled={loading}
                          className="text-[#00d4aa] hover:text-[#00b894] hover:bg-[#00d4aa]/10"
                        >
                          Set Default
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(address)}
                        className="text-zinc-400 hover:text-zinc-200"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      {!address.is_default && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(address.id)}
                          disabled={loading}
                          className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {!showForm && addresses.length === 0 && (
        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-12 text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-zinc-800/50 flex items-center justify-center">
              <MapPin className="w-10 h-10 text-zinc-600" />
            </div>
            <h3 className="text-lg font-semibold text-zinc-200 mb-2">No addresses yet</h3>
            <p className="text-zinc-500 mb-6 max-w-md mx-auto">
              Add your first address to start shopping and manage your deliveries
            </p>
            <Button 
              onClick={handleAddNew}
              className="bg-[#00d4aa] hover:bg-[#00b894] text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Address
            </Button>
          </CardContent>
        </Card>
      )}
    </AccountLayout>
  );
}

function SettingsIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}