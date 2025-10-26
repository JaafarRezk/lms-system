import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function PendingSubmissions({ pendingSubmissions }) {
  if (pendingSubmissions === 0) return null;

  return (
    <Card className="border-none shadow-lg bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-purple-500">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg text-gray-900 mb-1">
              Pending Submissions
            </h3>
            <p className="text-gray-600">
              You have {pendingSubmissions} submissions waiting to be graded
            </p>
          </div>
          <Link to="/assignments">
            <Button className="bg-purple-600 hover:bg-purple-700">
              Grade Now <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
