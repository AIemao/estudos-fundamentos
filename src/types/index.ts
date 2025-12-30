export type Concept = {
    id: string;
    label: string;
    description?: string;
};

export type Exercise = {
    id: string;
    title: string;
    command?: string;
    instructions: string;
    expectedResult?: string;
};

export type Resource = {
    type: 'article' | 'video' | 'docs';
    title: string;
    url: string;
};

export type Topic = {
    id: string;
    title: string;
    icon: string;
    description: string;
    concepts: Concept[];
    exercises: Exercise[];
    resources: Resource[];
};

export type Progress = {
    [topicId: string]: {
        concepts: string[];
        exercises: string[];
    };
};
