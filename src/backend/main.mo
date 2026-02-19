import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Migration "migration";

(with migration = Migration.run)
actor {
  type ExerciseRecord = {
    name : Text;
    completedAt : Time.Time;
  };

  type ExerciseMeta = {
    name : Text;
    recommendedSets : Nat;
  };

  let records = Map.empty<Time.Time, ExerciseRecord>();

  let exercisesMeta = [
    { name = "Push-ups"; recommendedSets = 3 },
    { name = "Squats"; recommendedSets = 3 },
    { name = "Lunges"; recommendedSets = 2 },
    { name = "Burpees"; recommendedSets = 2 },
    { name = "Planks"; recommendedSets = 4 },
  ];

  public shared ({ caller }) func completeExercise(name : Text) : async () {
    let entry : ExerciseRecord = {
      name;
      completedAt = Time.now();
    };
    records.add(Time.now(), entry);
  };

  public query ({ caller }) func getRoutineMeta() : async [ExerciseMeta] {
    exercisesMeta;
  };

  public query ({ caller }) func getWorkoutHistory() : async [ExerciseRecord] {
    records.values().toArray();
  };

  public query ({ caller }) func getTodayExercise() : async Text {
    let dayIndex = (Time.now() / (24 * 60 * 60 * 1000000000)) % exercisesMeta.size();
    let natDayIndex = dayIndex.toNat();
    exercisesMeta[natDayIndex].name;
  };
};
