import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Dumbbell } from 'lucide-react';
import { WorkoutLogger } from './WorkoutLogger';
import { WorkoutEditor } from './WorkoutEditor';
import { supabase } from '../../lib/supabase';
import type { Workout, WorkoutExercise } from '../../types/workout';

interface WorkoutCardProps {
  workout: Workout;
  onDelete: () => void;
}

export function WorkoutCard({ workout, onDelete }: WorkoutCardProps) {
  const [isLogging, setIsLogging] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [exercises, setExercises] = useState<WorkoutExercise[]>([]);
  const [loadingExercises, setLoadingExercises] = useState(true);

  useEffect(() => {
    async function fetchExercises() {
      setLoadingExercises(true);
      try {
        const { data, error } = await supabase
          .from('workout_exercises')
          .select(`
            *,
            exercise:exercises (*)
          `)
          .eq('workout_id', workout.id);

        if (error) throw error;
        setExercises(data || []);
      } catch (error) {
        console.error('Error fetching exercises:', error);
      } finally {
        setLoadingExercises(false);
      }
    }

    fetchExercises();
  }, [workout.id]);

  const handleClose = () => {
    setIsEditing(false);
    onDelete();
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString();
    } catch (error) {
      console.error('Error formatting date:', error);
      return '';
    }
  };

  return (
    <div className="bg-white dark:bg-darkBackground text-gray-900 dark:text-gray-200 rounded-lg shadow-md p-6 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{workout.name}</h3>
          {workout.description && (
            <p className="text-gray-600 dark:text-gray-400 mt-1">{workout.description}</p>
          )}
        </div>
        <div className="flex items-center space-x-4 text-gray-500 dark:text-gray-400">
          {workout.scheduled_date && (
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1 dark:text-gray-400" />
              <span className="text-sm dark:text-gray-300">
                {formatDate(workout.scheduled_date)}
              </span>
            </div>
          )}
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1 dark:text-gray-400" />
            <span className="text-sm dark:text-gray-300">~45 min</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {loadingExercises ? (
          <p className="text-gray-500 dark:text-gray-400">Loading exercises...</p>
        ) : (
          exercises?.map((exercise) => (
            <div
              key={exercise.id}
              className="flex items-center justify-between py-2 border-t border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center">
                <Dumbbell className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mr-3" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">{exercise.exercise.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {exercise.exercise.name === 'Run' ? (
                      <>
                        {exercise.sets} sets × {exercise.distance} meters in {exercise.time} minutes
                      </>
                    ) : (
                      <>
                        {exercise.sets} sets × {exercise.reps} reps
                        {exercise.weight && ` @ ${exercise.weight}`}
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-6 flex justify-end space-x-4">
        <button
          onClick={() => setIsEditing(true)}
          className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium"
        >
          Edit
        </button>
        <button
          onClick={() => setIsLogging(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 dark:bg-indigo-400 dark:hover:bg-indigo-300"
        >
          Start Workout
        </button>
      </div>

      {isLogging && (
        <WorkoutLogger
          workout={workout}
          onClose={() => setIsLogging(false)}
        />
      )}

      {isEditing && (
        <WorkoutEditor
          workout={workout}
          onClose={handleClose}
        />
      )}
    </div>
  );
}
