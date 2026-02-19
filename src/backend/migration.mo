module {
  // Old actor type from previous version with `[Text]` for exercises.
  type OldActor = {
    exercises : [Text];
  };

  type NewActor = {};

  public func run(old : OldActor) : NewActor {
    {}; // Explicitly discard exercises as they are now hardcoded.
  };
};
