import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { DurationStatementContext } from '$generated/context/duration-statement-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

describe('DurationStatementContext', () => {
	describe('#constructor', () => {
		it('should create a context from valid duration statements', () => {
			const context = DurationGrammarUtils.getParser(
				'1w 2d 10h 5m 30s 300ms',
			).durationStatement();

			expect(context).toBeInstanceOf(DurationStatementContext);
		});
	});

	describe('#ruleIndex', () => {
		it('should return the duration statement rule index', () => {
			const context = DurationGrammarUtils.getParser('1w').durationStatement();

			expect(context.ruleIndex).toBe(DurationParser.RULE_durationStatement);
		});
	});

	describe('#enterRule', () => {
		it('should call the duration listener when present', () => {
			const context = DurationGrammarUtils.getParser('1w').durationStatement();
			const listener = new DurationListener();
			listener.enterDurationStatement = jest.fn();

			context.enterRule(listener);

			expect(listener.enterDurationStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no duration handler', () => {
			const context = DurationGrammarUtils.getParser('1w').durationStatement();

			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call the duration listener when present', () => {
			const context = DurationGrammarUtils.getParser('1w').durationStatement();
			const listener = new DurationListener();
			listener.exitDurationStatement = jest.fn();

			context.exitRule(listener);

			expect(listener.exitDurationStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no duration handler', () => {
			const context = DurationGrammarUtils.getParser('1w').durationStatement();

			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#weeksStatement', () => {
		it('should return the weeks statement when present', () => {
			const context = DurationGrammarUtils.getParser('1w').durationStatement();

			expect(context.weeksStatement()?.getText()).toBe('1w');
		});
	});

	describe('#daysStatement', () => {
		it('should return the days statement when present', () => {
			const context = DurationGrammarUtils.getParser('2d').durationStatement();

			expect(context.daysStatement()?.getText()).toBe('2d');
		});
	});

	describe('#hoursStatement', () => {
		it('should return the hours statement when present', () => {
			const context = DurationGrammarUtils.getParser('10h').durationStatement();

			expect(context.hoursStatement()?.getText()).toBe('10h');
		});
	});

	describe('#minutesStatement', () => {
		it('should return the minutes statement when present', () => {
			const context = DurationGrammarUtils.getParser('5m').durationStatement();

			expect(context.minutesStatement()?.getText()).toBe('5m');
		});
	});

	describe('#secondsStatement', () => {
		it('should return the seconds statement when present', () => {
			const context = DurationGrammarUtils.getParser('30s').durationStatement();

			expect(context.secondsStatement()?.getText()).toBe('30s');
		});
	});

	describe('#millisecondsStatement', () => {
		it('should return the milliseconds statement when present', () => {
			const context = DurationGrammarUtils.getParser('300ms').durationStatement();

			expect(context.millisecondsStatement()?.getText()).toBe('300ms');
		});
	});

	describe('#accept', () => {
		it('should call the duration visitor when present', () => {
			const context = DurationGrammarUtils.getParser('1w').durationStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitDurationStatement = jest.fn(() => 'duration');

			expect(context.accept(visitor)).toBe('duration');
			expect(visitor.visitDurationStatement).toHaveBeenCalledWith(context);
		});

		it('should visit children when no duration visitor is present', () => {
			const context = DurationGrammarUtils.getParser('1w').durationStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitChildren = jest.fn(() => 'children');

			expect(context.accept(visitor)).toBe('children');
			expect(visitor.visitChildren).toHaveBeenCalledWith(context);
		});
	});
});
