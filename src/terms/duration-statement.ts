import { PlainDurationUtils } from '$core/plain-duration-utils';
import type { ParsedOptions } from '$core/types/parsed-options';
import type { DaysStatementContext } from '$generated/context/days-statement-context';
import type { DurationStatementContext } from '$generated/context/duration-statement-context';
import type { HoursStatementContext } from '$generated/context/hours-statement-context';
import type { MillisecondsStatementContext } from '$generated/context/milliseconds-statement-context';
import type { MinutesStatementContext } from '$generated/context/minutes-statement-context';
import type { SecondsStatementContext } from '$generated/context/seconds-statement-context';
import type { WeeksStatementContext } from '$generated/context/weeks-statement-context';
import type { BaseOperand } from '$terms/types/base-operand';

export type DurationContext =
	| WeeksStatementContext
	| DaysStatementContext
	| HoursStatementContext
	| MinutesStatementContext
	| SecondsStatementContext
	| MillisecondsStatementContext;

// The grammar defines NUMBER as `[0-9]+ ('.' [0-9]*)?`, optionally followed by
// a unit, so a statement context reads like `1.5w` or `12ms`.
const numberRegExp = /\d+(?:\.\d*)?/;

export class DurationStatement implements BaseOperand {
	public constructor(private readonly context: DurationStatementContext) {}

	public solve = (opt: ParsedOptions): number => {
		const plainDuration = {
			weeks: this.extractValue(this.context.weeksStatement()),
			days: this.extractValue(this.context.daysStatement()),
			hours: this.extractValue(this.context.hoursStatement()),
			minutes: this.extractValue(this.context.minutesStatement()),
			seconds: this.extractValue(this.context.secondsStatement()),
			millis: this.extractValue(this.context.millisecondsStatement()),
		};

		return PlainDurationUtils.getTimestamp(plainDuration, opt);
	};

	private extractValue = (context: DurationContext | null): number => {
		if (context === null) {
			return 0;
		}

		const numeric = context.getText().match(numberRegExp)?.[0];

		return numeric === undefined ? 0 : parseFloat(numeric);
	};
}
