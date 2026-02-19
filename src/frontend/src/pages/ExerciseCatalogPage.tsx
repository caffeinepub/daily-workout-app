import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetRoutineMeta } from '../hooks/useQueries';
import { ListChecks, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ExerciseCatalogPage() {
  const { data: exercises, isLoading, isError } = useGetRoutineMeta();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-gradient-to-br from-primary to-chart-1 p-2.5 rounded-xl shadow-lg">
            <ListChecks className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-black tracking-tight bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent">
            Exercise Catalog
          </h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Complete list of exercises with recommended sets
        </p>
      </div>

      <Card className="border-2 shadow-xl bg-gradient-to-br from-card to-card/50">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">All Exercises</CardTitle>
          <CardDescription>
            Each exercise includes the recommended number of sets to complete
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex justify-between items-center">
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-6 w-16" />
                </div>
              ))}
            </div>
          )}

          {isError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                Failed to load exercises. Please try again later.
              </AlertDescription>
            </Alert>
          )}

          {!isLoading && !isError && exercises && exercises.length > 0 && (
            <div className="rounded-lg border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-bold text-base">Exercise Name</TableHead>
                    <TableHead className="font-bold text-base text-right">Recommended Sets</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {exercises.map((exercise, index) => (
                    <TableRow 
                      key={index}
                      className="hover:bg-accent/50 transition-colors"
                    >
                      <TableCell className="font-semibold text-base">
                        {exercise.name}
                      </TableCell>
                      <TableCell className="text-right">
                        <span className="inline-flex items-center justify-center bg-gradient-to-br from-primary to-chart-1 text-primary-foreground font-bold px-4 py-1.5 rounded-full text-base shadow-md">
                          {Number(exercise.recommendedSets)}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {!isLoading && !isError && exercises && exercises.length === 0 && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>No exercises found</AlertTitle>
              <AlertDescription>
                There are no exercises available in the catalog yet.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
