'use client';
import { useState, useEffect, useCallback } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Filter, RefreshCw } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

type WellnessProvider = {
  wellness_provider_id: number;
  user_id: number;
  provider_type: 'Internal' | 'External';
  fname: string;
  lname: string;
  gender: string;
  profile_image: string | null;
  specialties: string;
  year_of_experience: number;
  qualification: string;
  profile_tagline: string;
  fee_amount: string;
  discount_fee_amount: string;
  session_completed: number;
  display_rating: string;
  is_active: boolean;
  mobile_no?: string;
  email?: string;
  role_id: number; // 2 = Psychologist, 3 = Dietician
};

type ProviderTypeFilter = 'all' | 'Internal' | 'External';
type SpecialtyFilter = 'all' | 'Psychologist' | 'Dietician';

export default function WellnessProvidersPage() {
  const [providers, setProviders] = useState<WellnessProvider[]>([]);
  const [filteredProviders, setFilteredProviders] = useState<WellnessProvider[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [providerTypeFilter, setProviderTypeFilter] = useState<ProviderTypeFilter>('all');
  const [specialtyFilter, setSpecialtyFilter] = useState<SpecialtyFilter>('all');

  const fetchProviders = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/wellnessProvider/getWellnessProviderList`);
      const data = await response.json();
      if (data.statusCode === 200) {
        setProviders(data.data.wplist);
      }
    } catch (error) {
      console.error('Error fetching providers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProviders = useCallback(() => {
    let result = [...providers];

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(provider => 
        provider.fname.toLowerCase().includes(term) || 
        provider.lname.toLowerCase().includes(term) ||
        provider.specialties.toLowerCase().includes(term) ||
        provider.qualification.toLowerCase().includes(term)
  )}

    // Apply provider type filter
    if (providerTypeFilter !== 'all') {
      result = result.filter(provider => provider.provider_type === providerTypeFilter);
    }

    // Apply specialty filter
    if (specialtyFilter !== 'all') {
      const roleId = specialtyFilter === 'Psychologist' ? 2 : 3;
      result = result.filter(provider => provider.role_id === roleId);
    }

    setFilteredProviders(result);
  }, [providers, searchTerm, providerTypeFilter, specialtyFilter]);

  useEffect(() => {
    fetchProviders();
  }, []);

  useEffect(() => {
    filterProviders();
  }, [filterProviders]);

  const getProviderCount = (type: ProviderTypeFilter, specialty: SpecialtyFilter) => {
    let count = providers;
    
    if (type !== 'all') {
      count = count.filter(p => p.provider_type === type);
    }
    
    if (specialty !== 'all') {
      const roleId = specialty === 'Psychologist' ? 2 : 3;
      count = count.filter(p => p.role_id === roleId);
    }
    
    return count.length;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Wellness Providers</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Providers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{providers.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Internal</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getProviderCount('Internal', 'all')}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">External</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getProviderCount('External', 'all')}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Dieticians</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getProviderCount('all', 'Dietician')}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Psychologists</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getProviderCount('all', 'Psychologist')}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search providers..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          <Select 
            value={providerTypeFilter} 
            onValueChange={(value: ProviderTypeFilter) => setProviderTypeFilter(value)}
          >
            <SelectTrigger className="w-[180px]">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <SelectValue placeholder="Provider Type" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Internal">Internal</SelectItem>
              <SelectItem value="External">External</SelectItem>
            </SelectContent>
          </Select>
          
          <Select 
            value={specialtyFilter} 
            onValueChange={(value: SpecialtyFilter) => setSpecialtyFilter(value)}
          >
            <SelectTrigger className="w-[180px]">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <SelectValue placeholder="Specialty" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Specialties</SelectItem>
              <SelectItem value="Psychologist">Psychologists</SelectItem>
              <SelectItem value="Dietician">Dieticians</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" onClick={fetchProviders}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Providers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Providers List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Provider</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Contacts</TableHead>
                <TableHead>Specialty</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead>Sessions</TableHead>
                {/* <TableHead>Rating</TableHead> */}
                <TableHead>Status</TableHead>
                <TableHead>Fee</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={8} className="h-24 text-center">
                    Loading...
                  </TableCell>
                </TableRow>
              ) : filteredProviders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="h-24 text-center">
                    No providers found
                  </TableCell>
                </TableRow>
              ) : (
                filteredProviders.map((provider) => (
                  <TableRow key={provider.wellness_provider_id}>
                    <TableCell>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={provider.profile_image || undefined} />
                          <AvatarFallback>
                            {provider.fname.charAt(0)}{provider.lname.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{provider.fname} {provider.lname}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={provider.provider_type === 'Internal' ? 'default' : 'secondary'}>
                        {provider.provider_type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <span className='text-sm'>{provider.mobile_no}</span> <br />
                        <span className='text-sm'> {provider.email}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {provider.role_id === 2 ? 'Psychologist' : 'Dietician'}
                    </TableCell>
                    <TableCell>{provider.year_of_experience} years</TableCell>
                    <TableCell>{provider.session_completed}</TableCell>
                    {/* <TableCell>
                      <div className="flex items-center">
                        <span className="mr-1">{provider.display_rating}</span>
                        <StarIcon className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      </div>
                    </TableCell> */}
                    <TableCell>
                      <Badge variant={provider.is_active ? 'default' : 'destructive'}>
                        {provider.is_active ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      ₹{provider.discount_fee_amount}
                      {provider.fee_amount !== provider.discount_fee_amount && (
                        <span className="text-sm text-muted-foreground line-through ml-2">
                          ₹{provider.fee_amount}
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

// function StarIcon(props: React.SVGProps<SVGSVGElement>) {
//   return (
//     <svg
//       {...props}
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
//     </svg>
//   );
// }