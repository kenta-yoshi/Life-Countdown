/**
 * 生年月日と寿命から、人生の進捗状況と残り時間を計算する
 * 
 * @param {string} birthDateString - 生年月日 (YYYY-MM-DD)
 * @param {number} lifeExpectancyYears - 寿命（年）, デフォルト80
 * @returns {Object} 計算結果
 */
export const calculateLifeStats = (birthDateString, lifeExpectancyYears = 80) => {
    if (!birthDateString) return null;

    const birthDate = new Date(birthDateString);
    const now = new Date();

    // 寿命の終了日（誕生日 + 寿命年数）
    const deathDate = new Date(birthDate);
    deathDate.setFullYear(deathDate.getFullYear() + lifeExpectancyYears);

    // 全期間（ミリ秒）
    const totalLifeSpanMs = deathDate.getTime() - birthDate.getTime();

    // 経過期間（ミリ秒）
    const elapsedTimeMs = now.getTime() - birthDate.getTime();

    // 残り期間（ミリ秒）
    const remainingTimeMs = deathDate.getTime() - now.getTime();

    // 進捗率（0.0 - 1.0）
    const progress = Math.min(Math.max(elapsedTimeMs / totalLifeSpanMs, 0), 1);

    // 残り時間の詳細計算
    let remaining = Math.max(0, remainingTimeMs);

    const seconds = Math.floor((remaining / 1000) % 60);
    const minutes = Math.floor((remaining / (1000 * 60)) % 60);
    const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
    const days = Math.floor(remaining / (1000 * 60 * 60 * 24));

    // 年単位の概算（より正確な表示のため）
    const yearsLeft = Math.floor(days / 365.25);
    const daysLeftAfterYears = Math.floor(days % 365.25);

    // ブロック表示用（週単位）
    // 80年 * 52週 ≈ 4160ブロック
    const totalWeeks = Math.floor(totalLifeSpanMs / (7 * 24 * 60 * 60 * 1000));
    const passedWeeks = Math.floor(elapsedTimeMs / (7 * 24 * 60 * 60 * 1000));

    return {
        totalLifeSpanMs,
        elapsedTimeMs,
        remainingTimeMs,
        progress,
        remaining: {
            totalDays: days,
            years: yearsLeft,
            days: daysLeftAfterYears,
            hours,
            minutes,
            seconds
        },
        weeks: {
            total: totalWeeks,
            passed: passedWeeks
        },
        dates: {
            birth: birthDate,
            death: deathDate,
            now
        }
    };
};
