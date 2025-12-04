import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    return (
        
        <AppLayout breadcrumbs={breadcrumbs}>
           <Head title="Dashboard" />

           <div className="bg-white p-6 rounded-xl shadow mb-10">
          <h3 className="text-xl font-semibold mb-4">File Management</h3>

          <ul className="mt-4 space-y-2">

          </ul>
        </div>

        {/* ----------- KPI CARDS ----------- */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-white shadow p-6 rounded-xl">
            <h3 className="text-gray-500">Total Users</h3>
            <p className="text-3xl font-bold mt-2">520</p>
          </div>
          <div className="bg-white shadow p-6 rounded-xl">
            <h3 className="text-gray-500">Pending Requests</h3>
            <p className="text-3xl font-bold mt-2">34</p>
          </div>
          <div className="bg-white shadow p-6 rounded-xl">
            <h3 className="text-gray-500">Resolved Issues</h3>
            <p className="text-3xl font-bold mt-2">198</p>
          </div>
        </div>

        {/* ----------- SYSTEM ACTIVITY SECTION ----------- */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-4">Recent System Activity</h3>
          <ul className="space-y-3">
            <li className="border-b pb-2 text-gray-700">✔ New user registered</li>
            <li className="border-b pb-2 text-gray-700">✔ System request approved</li>
            <li className="border-b pb-2 text-gray-700">✔ Network diagnostics completed</li>
            <li className="text-gray-700">✔ Customer ticket resolved</li>
          </ul>
        </div>
    
        </AppLayout>
    
    );
}
