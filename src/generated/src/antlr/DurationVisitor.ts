// Generated from ./src/antlr/Duration.g4 by ANTLR 4.13.2

import {ParseTreeVisitor} from 'antlr4';


import { ParseDurationContext } from "./DurationParser.js";
import { DurationExpressionContext } from "./DurationParser.js";
import { DurationExpressionTailContext } from "./DurationParser.js";
import { DurationTermContext } from "./DurationParser.js";
import { DurationTermTailContext } from "./DurationParser.js";
import { DurationFactorContext } from "./DurationParser.js";
import { DurationStatementContext } from "./DurationParser.js";
import { WeeksStatementContext } from "./DurationParser.js";
import { DaysStatementContext } from "./DurationParser.js";
import { HoursStatementContext } from "./DurationParser.js";
import { MinutesStatementContext } from "./DurationParser.js";
import { SecondsStatementContext } from "./DurationParser.js";
import { MillisecondsStatementContext } from "./DurationParser.js";
import { ValueStatementContext } from "./DurationParser.js";


/**
 * This interface defines a complete generic visitor for a parse tree produced
 * by `DurationParser`.
 *
 * @param <Result> The return type of the visit operation. Use `void` for
 * operations with no return type.
 */
export default class DurationVisitor<Result> extends ParseTreeVisitor<Result> {
	/**
	 * Visit a parse tree produced by `DurationParser.parseDuration`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitParseDuration?: (ctx: ParseDurationContext) => Result;
	/**
	 * Visit a parse tree produced by `DurationParser.durationExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDurationExpression?: (ctx: DurationExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `DurationParser.durationExpressionTail`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDurationExpressionTail?: (ctx: DurationExpressionTailContext) => Result;
	/**
	 * Visit a parse tree produced by `DurationParser.durationTerm`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDurationTerm?: (ctx: DurationTermContext) => Result;
	/**
	 * Visit a parse tree produced by `DurationParser.durationTermTail`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDurationTermTail?: (ctx: DurationTermTailContext) => Result;
	/**
	 * Visit a parse tree produced by `DurationParser.durationFactor`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDurationFactor?: (ctx: DurationFactorContext) => Result;
	/**
	 * Visit a parse tree produced by `DurationParser.durationStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDurationStatement?: (ctx: DurationStatementContext) => Result;
	/**
	 * Visit a parse tree produced by `DurationParser.weeksStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitWeeksStatement?: (ctx: WeeksStatementContext) => Result;
	/**
	 * Visit a parse tree produced by `DurationParser.daysStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDaysStatement?: (ctx: DaysStatementContext) => Result;
	/**
	 * Visit a parse tree produced by `DurationParser.hoursStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitHoursStatement?: (ctx: HoursStatementContext) => Result;
	/**
	 * Visit a parse tree produced by `DurationParser.minutesStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitMinutesStatement?: (ctx: MinutesStatementContext) => Result;
	/**
	 * Visit a parse tree produced by `DurationParser.secondsStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitSecondsStatement?: (ctx: SecondsStatementContext) => Result;
	/**
	 * Visit a parse tree produced by `DurationParser.millisecondsStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitMillisecondsStatement?: (ctx: MillisecondsStatementContext) => Result;
	/**
	 * Visit a parse tree produced by `DurationParser.valueStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitValueStatement?: (ctx: ValueStatementContext) => Result;
}

