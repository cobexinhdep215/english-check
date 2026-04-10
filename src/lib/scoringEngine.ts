import fs from 'fs';
import path from 'path';

export interface Question {
    id: string;
    grade: number;
    type: 'choice' | 'essay';
    difficulty: 'easy' | 'medium' | 'hard';
    content: string;
    options?: string[];
    correctAnswer?: string;
}

export interface GeneratedQuestion extends Question {
    points: number;
}

export function loadQuestions(): Question[] {
    try {
        const filePath = path.join(process.cwd(), 'src', 'data', 'questionBank.json');
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error loading question bank:', error);
        return [];
    }
}

// Strictly slices random unique questions from the pool. No duplication.
export function pickRandomQuestions(pool: Question[], count: number, type: 'choice' | 'essay'): Question[] {
    const filtered = pool.filter(q => q.type === type);
    // Random shuffle
    const shuffled = [...filtered].sort(() => 0.5 - Math.random());

    // Cap at what's available
    return shuffled.slice(0, count);
}

export function calculateTest(
    grade: number,
    format: 'choice' | 'essay' | 'mixed',
    duration: 15 | 60 | 90,
    mixRatio: number
) {
    // Determine requested total question count based on duration
    const requestedTotalQuestions = duration === 15 ? 20 : duration === 60 ? 50 : 70;

    // Load question bank
    const allQuestions = loadQuestions() || [];

    // Filter by grade. If none exist for grade, use all (fallback for mock data)
    let gradePool = allQuestions.filter(q => q.grade === grade);
    if (gradePool.length === 0) gradePool = allQuestions;

    let requestedChoiceCount = 0;
    let requestedEssayCount = 0;

    if (format === 'choice') {
        requestedChoiceCount = requestedTotalQuestions;
    } else if (format === 'essay') {
        requestedEssayCount = requestedTotalQuestions;
    } else if (format === 'mixed') {
        requestedChoiceCount = Math.round((requestedTotalQuestions * mixRatio) / 100);
        requestedEssayCount = requestedTotalQuestions - requestedChoiceCount;
    }

    // Find actual maximum available
    const availableChoice = gradePool.filter(q => q.type === 'choice').length;
    const availableEssay = gradePool.filter(q => q.type === 'essay').length;

    // Cap requested counts to available
    const finalChoiceCount = Math.min(requestedChoiceCount, availableChoice);
    const finalEssayCount = Math.min(requestedEssayCount, availableEssay);

    let pointsPerChoice = 0;
    let pointsPerEssay = 0;

    // Calculate points dynamically. Still aiming for 100 overall total if there are enough items.
    // We divide the allocated percentage budget by ACTUAL items instead.
    if (format === 'choice') {
        pointsPerChoice = finalChoiceCount > 0 ? 100 / finalChoiceCount : 0;
    } else if (format === 'essay') {
        pointsPerEssay = finalEssayCount > 0 ? 100 / finalEssayCount : 0;
    } else if (format === 'mixed') {
        // If mixing but one side has 0 items, all 100 points move to the other side
        if (finalChoiceCount === 0 && finalEssayCount > 0) {
            pointsPerEssay = 100 / finalEssayCount;
        } else if (finalEssayCount === 0 && finalChoiceCount > 0) {
            pointsPerChoice = 100 / finalChoiceCount;
        } else {
            // distribute points according to ratio
            pointsPerChoice = finalChoiceCount > 0 ? mixRatio / finalChoiceCount : 0;
            pointsPerEssay = finalEssayCount > 0 ? (100 - mixRatio) / finalEssayCount : 0;
        }
    }

    // Pick questions
    const generatedChoices = pickRandomQuestions(gradePool, finalChoiceCount, 'choice').map(q => ({
        ...q,
        points: pointsPerChoice
    }));

    const generatedEssays = pickRandomQuestions(gradePool, finalEssayCount, 'essay').map(q => ({
        ...q,
        points: pointsPerEssay
    }));

    // Mix them up (putting choices first)
    const finalQuestions = [...generatedChoices, ...generatedEssays];

    return {
        grade,
        duration,
        totalQuestions: finalChoiceCount + finalEssayCount,
        requestedTotalQuestions,
        format,
        summary: {
            choiceQuestions: finalChoiceCount,
            essayQuestions: finalEssayCount,
            pointsPerChoice,
            pointsPerEssay
        },
        questions: finalQuestions
    };
}
